const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { after, before, test } = require("node:test");
const { once } = require("node:events");
const { DatabaseSync } = require("node:sqlite");
const vm = require("node:vm");
const { GES_CURRICULUM } = require("../curriculum-data");
const {
  READING_COMPREHENSION,
  STARTER_COMPUTING_QUESTIONS,
  generateUniqueTopicQuestions
} = require("./quiz-content");
const { createApp } = require("./server");

const uploadsDirectory = fs.mkdtempSync(path.join(os.tmpdir(), "learning-with-joseph-test-"));
const { app, close } = createApp({
  dbPath: ":memory:",
  uploadsDir: uploadsDirectory,
  env: {
    ADMIN_USERNAME: "Joseph",
    ADMIN_PASSWORD: "test-password-that-is-long-enough",
    NODE_ENV: "test"
  }
});
const server = app.listen(0, "127.0.0.1");
let baseUrl;

before(async () => {
  await once(server, "listening");
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  server.close();
  await once(server, "close");
  close();
  fs.rmSync(uploadsDirectory, { recursive: true, force: true });
});

async function request(path, { cookie, ...options } = {}) {
  const headers = { ...(options.body ? { "content-type": "application/json" } : {}), ...options.headers };
  if (cookie) headers.cookie = cookie;
  const response = await fetch(`${baseUrl}${path}`, { ...options, headers });
  const body = response.headers.get("content-type")?.includes("application/json")
    ? await response.json()
    : null;
  const setCookie = response.headers.get("set-cookie") || "";
  return { response, body, cookie: setCookie.split(";")[0], setCookie };
}

test("student accounts, progress, admin permissions, and restricted posts work", async () => {
  const registered = await request("/api/auth/register", {
    method: "POST",
    body: JSON.stringify({
      username: "Amina Learner",
      password: "a-secure-student-password",
      grade: "Grade 8"
    })
  });
  assert.equal(registered.response.status, 201);
  assert.equal(registered.body.user.username, "Amina Learner");
  assert.equal("password" in registered.body.user, false);
  assert.match(registered.cookie, /^lw_session=/);
  assert.match(registered.setCookie, /HttpOnly/i);
  assert.match(registered.setCookie, /SameSite=Lax/i);

  const restoredSession = await request("/api/auth/me", { cookie: registered.cookie });
  assert.equal(restoredSession.body.user.username, "Amina Learner");

  const duplicate = await request("/api/auth/register", {
    method: "POST",
    body: JSON.stringify({
      username: "amina learner",
      password: "another-secure-password",
      grade: "Grade 8"
    })
  });
  assert.equal(duplicate.response.status, 409);

  const progress = await request("/api/student/progress", {
    method: "PUT",
    cookie: registered.cookie,
    body: JSON.stringify({ points: 15, starterDone: true, completedTasks: ["starter"] })
  });
  assert.equal(progress.response.status, 400);
  const unchangedProgress = await request("/api/student/progress", { cookie: registered.cookie });
  assert.equal(unchangedProgress.body.progress.points, 0);

  const forbidden = await request("/api/admin/posts", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify({ title: "Not allowed" })
  });
  assert.equal(forbidden.response.status, 401);

  const adminLogin = await request("/api/admin/login", {
    method: "POST",
    body: JSON.stringify({ username: "Joseph", password: "test-password-that-is-long-enough" })
  });
  assert.equal(adminLogin.response.status, 200);

  const createdPost = await request("/api/admin/posts", {
    method: "POST",
    cookie: adminLogin.cookie,
    body: JSON.stringify({
      id: "post_grade8",
      target: "topic-notes",
      grade: "Grade 8",
      title: "Grade 8 notes",
      content: "Private class material",
      answers: "",
      visibility: "grade",
      allowedGrade: "Grade 8",
      pdfName: "practice.pdf",
      pdfData: `data:application/pdf;base64,${Buffer.from("%PDF-1.4\nsmoke-test").toString("base64")}`,
      expiresAt: Date.now() + 60_000
    })
  });
  assert.equal(createdPost.response.status, 201);
  const uploadedPdf = path.join(uploadsDirectory, createdPost.body.post.pdfFile);
  assert.equal(fs.existsSync(uploadedPdf), true);

  const studentPosts = await request("/api/posts", { cookie: registered.cookie });
  assert.equal(studentPosts.body.posts.length, 1);
  assert.equal(studentPosts.body.posts[0].id, "post_grade8");
  assert.equal(studentPosts.body.posts[0].pdfName, "practice.pdf");
  assert.match(studentPosts.body.posts[0].pdfUrl, /^\/api\/posts\/post_grade8\/pdf$/);

  const pdfResponse = await fetch(`${baseUrl}${studentPosts.body.posts[0].pdfUrl}`, {
    headers: { cookie: registered.cookie }
  });
  assert.equal(pdfResponse.status, 200);
  assert.equal(pdfResponse.headers.get("content-type"), "application/pdf");
  assert.equal(Buffer.from(await pdfResponse.arrayBuffer()).subarray(0, 5).toString(), "%PDF-");

  const publicPosts = await request("/api/posts");
  assert.equal(publicPosts.body.posts.length, 0);
  const restrictedPdf = await fetch(`${baseUrl}${studentPosts.body.posts[0].pdfUrl}`);
  assert.equal(restrictedPdf.status, 404);

  const review = await request("/api/reviews", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify({
      id: "review_1",
      rating: 5,
      text: "This helped me learn.",
      author: "Forged Name (Grade 9)"
    })
  });
  assert.equal(review.response.status, 201);
  assert.equal(review.body.review.author, "Amina Learner (Grade 8)");
  assert.equal(review.body.pointsAwarded, 5);
  assert.equal(review.body.progress.points, 5);

  const secondReview = await request("/api/reviews", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify({
      id: "review_2",
      rating: 4,
      text: "A second useful review."
    })
  });
  assert.equal(secondReview.body.pointsAwarded, 0);
  assert.equal(secondReview.body.progress.points, 5);

  const reviewList = await request("/api/reviews");
  assert.equal(reviewList.body.reviews.length, 2);
  assert.ok(reviewList.body.reviews.every(reviewItem => reviewItem.author === "Amina Learner (Grade 8)"));

  const leaderboard = await request("/api/leaderboard");
  assert.equal(leaderboard.body.students[0].username, "Learner 01");

  const publicPageResponse = await fetch(`${baseUrl}/`);
  const publicPageSource = await publicPageResponse.text();
  assert.equal(publicPageResponse.status, 200);
  assert.match(publicPageSource, /src="\/curriculum-data\.js"/);
  assert.doesNotMatch(publicPageSource, /STARTER_COMPUTING_QUESTIONS|generateUniqueTopicQuestions|SPELLING_WORDS|READING_COMPREHENSION/);
  const publicCurriculumResponse = await fetch(`${baseUrl}/curriculum-data.js`);
  const publicCurriculumSource = await publicCurriculumResponse.text();
  assert.equal(publicCurriculumResponse.status, 200);
  assert.match(publicCurriculumSource, /LearningCurriculum/);
  assert.doesNotMatch(publicCurriculumSource, /\bans\s*:/);
  assert.doesNotMatch(publicPageSource, /generativelanguage\.googleapis\.com|GEMINI_API_KEY/);
  const inlinePageScripts = [...publicPageSource.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
    .filter(match => !/\bsrc\s*=/.test(match[1]))
    .map(match => match[2]);
  assert.doesNotThrow(() => new vm.Script([
    inlinePageScripts[0],
    publicCurriculumSource,
    ...inlinePageScripts.slice(1)
  ].join("\n")));

  const privateSource = await request("/backend/server.js");
  assert.equal(privateSource.response.status, 404);
  const privateQuizSource = await request("/backend/quiz-content.js");
  assert.equal(privateQuizSource.response.status, 404);

  const deletedPost = await request("/api/admin/posts/post_grade8", {
    method: "DELETE",
    cookie: adminLogin.cookie
  });
  assert.equal(deletedPost.response.status, 200);
  assert.equal(fs.existsSync(uploadedPdf), false);

  await request("/api/auth/logout", { method: "POST", cookie: registered.cookie });
  const revokedSession = await request("/api/auth/me", { cookie: registered.cookie });
  assert.equal(revokedSession.body.user, null);
});

test("invalid credentials and progress are rejected and logout revokes the session", async () => {
  const invalidAdminLogin = await request("/api/admin/login", {
    method: "POST",
    body: JSON.stringify({ username: "Joseph", password: "incorrect-password" })
  });
  assert.equal(invalidAdminLogin.response.status, 401);

  const registered = await request("/api/auth/register", {
    method: "POST",
    body: JSON.stringify({
      username: "Validation Learner",
      password: "valid-student-password",
      grade: "Grade 7"
    })
  });
  assert.equal(registered.response.status, 201);

  const invalidStudentLogin = await request("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ username: "Validation Learner", password: "incorrect-password" })
  });
  assert.equal(invalidStudentLogin.response.status, 401);

  for (const progress of [
    { points: -1, starterDone: true, completedTasks: ["starter"] },
    { points: 1.5, starterDone: true, completedTasks: ["starter"] },
    { points: 7, starterDone: true, completedTasks: [42] }
  ]) {
    const invalidProgress = await request("/api/student/progress", {
      method: "PUT",
      cookie: registered.cookie,
      body: JSON.stringify(progress)
    });
    assert.equal(invalidProgress.response.status, 400);
  }

  const unchangedProgress = await request("/api/student/progress", { cookie: registered.cookie });
  assert.equal(unchangedProgress.body.progress.points, 0);
  assert.deepEqual(unchangedProgress.body.progress.completedTasks, []);

  const starterChallenge = await request("/api/student/quizzes/starter/start", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify({})
  });
  assert.equal(starterChallenge.response.status, 200);
  assert.equal(starterChallenge.body.questions.length, 5);
  assert.ok(starterChallenge.body.questions.every(question =>
    !Object.hasOwn(question, "ans") && !Object.hasOwn(question, "answer")
  ));
  const otherStudent = await request("/api/auth/register", {
    method: "POST",
    body: JSON.stringify({
      username: "Other Learner",
      password: "another-valid-student-password",
      grade: "Grade 8"
    })
  });
  assert.equal(otherStudent.response.status, 201);
  const otherStudentSubmission = await request("/api/student/quizzes/starter/submit", {
    method: "POST",
    cookie: otherStudent.cookie,
    body: JSON.stringify({
      attemptId: starterChallenge.body.attemptId,
      answers: STARTER_COMPUTING_QUESTIONS.map(question => question.ans)
    })
  });
  assert.equal(otherStudentSubmission.response.status, 409);
  const simultaneousTopicChallenge = await request("/api/student/quizzes/topic/start", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify({ grade: "Grade 7", subject: "Computing", topicIndex: 0 })
  });
  assert.equal(simultaneousTopicChallenge.response.status, 200);
  const starterQuiz = await request("/api/student/quizzes/starter/submit", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify({
      attemptId: starterChallenge.body.attemptId,
      answers: STARTER_COMPUTING_QUESTIONS.map(question => question.ans)
    })
  });
  assert.equal(starterQuiz.response.status, 200);
  assert.equal(starterQuiz.body.score, 5);
  assert.equal(starterQuiz.body.pointsAwarded, 30);
  assert.equal(starterQuiz.body.progress.starterDone, true);

  const replayedStarterQuiz = await request("/api/student/quizzes/starter/submit", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify({
      attemptId: starterChallenge.body.attemptId,
      answers: STARTER_COMPUTING_QUESTIONS.map(question => question.ans)
    })
  });
  assert.equal(replayedStarterQuiz.response.status, 409);

  const duplicateStarterChallenge = await request("/api/student/quizzes/starter/start", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify({})
  });
  const duplicateStarterQuiz = await request("/api/student/quizzes/starter/submit", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify({
      attemptId: duplicateStarterChallenge.body.attemptId,
      answers: STARTER_COMPUTING_QUESTIONS.map(question => question.ans)
    })
  });
  assert.equal(duplicateStarterQuiz.body.awarded, false);
  assert.equal(duplicateStarterQuiz.body.progress.points, 30);

  const topicChallenge = await request("/api/student/quizzes/topic/start", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify({
      grade: "Grade 7",
      subject: "Computing",
      topicIndex: 0
    })
  });
  assert.equal(topicChallenge.response.status, 200);
  assert.equal(topicChallenge.body.objectives.length, 15);
  assert.ok(topicChallenge.body.objectives.every(question =>
    !Object.hasOwn(question, "ans") && !Object.hasOwn(question, "answer")
  ));
  assert.ok(topicChallenge.body.theory.every(question => !Object.hasOwn(question, "guide")));
  const generatedTopic = generateUniqueTopicQuestions(
    "Grade 7",
    "Computing",
    GES_CURRICULUM["Grade 7"].Computing[0],
    0
  );
  const topicAnswers = generatedTopic.objectives.map(question => question.ans);
  const topicSubmission = {
    attemptId: topicChallenge.body.attemptId,
    answers: topicAnswers,
    theoryAnswers: ["answer one", "answer two", "", "", ""]
  };
  const topicQuiz = await request("/api/student/quizzes/topic/submit", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify(topicSubmission)
  });
  assert.equal(topicQuiz.response.status, 200);
  assert.equal(topicQuiz.body.score, 15);
  assert.equal(topicQuiz.body.pointsAwarded, 20);
  assert.equal(topicQuiz.body.progress.points, 50);
  assert.equal(topicQuiz.body.theoryGuides.length, 5);

  const repeatedTopicChallenge = await request("/api/student/quizzes/topic/start", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify({
      grade: "Grade 7",
      subject: "Computing",
      topicIndex: 0
    })
  });
  const repeatedTopic = await request("/api/student/quizzes/topic/submit", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify({ ...topicSubmission, attemptId: repeatedTopicChallenge.body.attemptId })
  });
  assert.equal(repeatedTopic.body.awarded, false);
  assert.equal(repeatedTopic.body.progress.points, 50);

  const invalidTopic = await request("/api/student/quizzes/topic/start", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify({
      grade: "Grade 7",
      subject: "Computing",
      topicIndex: 6
    })
  });
  assert.equal(invalidTopic.response.status, 400);

  const spellingChallenge = await request("/api/student/quizzes/spelling/start", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify({ grade: "Grade 7", wordIndex: 1 })
  });
  assert.equal(spellingChallenge.response.status, 200);
  assert.equal(spellingChallenge.body.word, undefined);
  assert.equal(typeof spellingChallenge.body.hint, "string");
  const spellingWord = await request("/api/student/quizzes/spelling/speak", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify({ attemptId: spellingChallenge.body.attemptId })
  });
  assert.equal(spellingWord.body.word, "ALGORITHM");
  const spelling = await request("/api/student/quizzes/spelling/submit", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify({ attemptId: spellingChallenge.body.attemptId, answer: "algorithm" })
  });
  assert.equal(spelling.body.correct, true);
  assert.equal(spelling.body.pointsAwarded, 5);

  const wrongSpellingChallenge = await request("/api/student/quizzes/spelling/start", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify({ grade: "Grade 7", wordIndex: 0 })
  });
  const wrongSpelling = await request("/api/student/quizzes/spelling/submit", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify({ attemptId: wrongSpellingChallenge.body.attemptId, answer: "wrong" })
  });
  assert.equal(wrongSpelling.body.correct, false);
  assert.equal(wrongSpelling.body.progress, undefined);
  assert.ok(wrongSpelling.body.attemptId);
  const replayedWrongSpelling = await request("/api/student/quizzes/spelling/submit", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify({ attemptId: wrongSpellingChallenge.body.attemptId, answer: "algorithm" })
  });
  assert.equal(replayedWrongSpelling.response.status, 409);

  const removedReadingAward = await request("/api/student/awards/reading", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify({ passageIndex: 1 })
  });
  assert.equal(removedReadingAward.response.status, 404);

  const readingChallenge = await request("/api/student/quizzes/reading/start", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify({ passageIndex: 1 })
  });
  assert.equal(readingChallenge.response.status, 200);
  assert.equal(readingChallenge.body.questions.length, 3);
  assert.ok(readingChallenge.body.questions.every(question =>
    !Object.hasOwn(question, "ans") && !Object.hasOwn(question, "answer")
  ));
  const readingAnswers = READING_COMPREHENSION[1].map(question => question.ans);
  const passingReadingAnswers = [...readingAnswers];
  passingReadingAnswers[0] = (passingReadingAnswers[0] + 1) % 4;
  const incorrectReadingAnswers = readingAnswers.map(answer => (answer + 1) % 4);
  const incorrectReading = await request("/api/student/quizzes/reading/submit", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify({
      attemptId: readingChallenge.body.attemptId,
      answers: incorrectReadingAnswers
    })
  });
  assert.equal(incorrectReading.response.status, 200);
  assert.equal(incorrectReading.body.correct, false);
  assert.equal(incorrectReading.body.pointsAwarded, 0);
  const replayedReading = await request("/api/student/quizzes/reading/submit", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify({
      attemptId: readingChallenge.body.attemptId,
      answers: readingAnswers
    })
  });
  assert.equal(replayedReading.response.status, 409);

  const correctReadingChallenge = await request("/api/student/quizzes/reading/start", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify({ passageIndex: 1 })
  });
  const reading = await request("/api/student/quizzes/reading/submit", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify({
      attemptId: correctReadingChallenge.body.attemptId,
      answers: passingReadingAnswers
    })
  });
  assert.equal(reading.body.correct, true);
  assert.equal(reading.body.score, 2);
  assert.equal(reading.body.pointsAwarded, 5);
  const repeatedReadingChallenge = await request("/api/student/quizzes/reading/start", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify({ passageIndex: 1 })
  });
  const repeatedReading = await request("/api/student/quizzes/reading/submit", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify({
      attemptId: repeatedReadingChallenge.body.attemptId,
      answers: passingReadingAnswers
    })
  });
  assert.equal(repeatedReading.body.awarded, false);

  const disabledMathMarker = await request("/api/student/math-marker", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify({ question: "Solve 2 + 2" })
  });
  assert.equal(disabledMathMarker.response.status, 503);
  assert.match(disabledMathMarker.body.error, /guardian-consent process/);
  const removedMathPhotoAward = await request("/api/student/awards/math-photo", {
    method: "POST",
    cookie: registered.cookie,
    body: JSON.stringify({})
  });
  assert.equal(removedMathPhotoAward.response.status, 404);

  const logout = await request("/api/auth/logout", {
    method: "POST",
    cookie: registered.cookie
  });
  assert.equal(logout.response.status, 200);
  assert.match(logout.setCookie, /Max-Age=0/i);

  const revokedSession = await request("/api/auth/me", { cookie: registered.cookie });
  assert.equal(revokedSession.body.user, null);
  const protectedProgress = await request("/api/student/progress", { cookie: registered.cookie });
  assert.equal(protectedProgress.response.status, 401);
});

test("AI math marking keeps its key server-side and awards photo points only after successful marking", async () => {
  let upstreamRequests = 0;
  const instance = createApp({
    dbPath: ":memory:",
    env: {
      AI_MARKER_ENABLED: "true",
      GEMINI_API_KEY: "test-only-gemini-key",
      NODE_ENV: "test"
    },
    fetch: async (url, options) => {
      upstreamRequests += 1;
      assert.equal(new URL(url).search, "");
      assert.equal(options.headers["x-goog-api-key"], "test-only-gemini-key");
      const body = JSON.parse(options.body);
      assert.match(body.contents[0].parts[0].text, /friendly Ghanaian GES Mathematics examiner/);
      assert.equal(body.contents[0].parts[1].inlineData.mimeType, "image/png");
      if (upstreamRequests === 1) return { ok: false, status: 503 };
      return {
        ok: true,
        json: async () => ({ candidates: [{ content: { parts: [{ text: "Good work. Score: 8/10." }] } }] })
      };
    }
  });
  const instanceServer = instance.app.listen(0, "127.0.0.1");
  await once(instanceServer, "listening");

  try {
    const url = `http://127.0.0.1:${instanceServer.address().port}`;
    const registration = await fetch(`${url}/api/auth/register`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        username: "AI Marker Learner",
        password: "ai-marker-test-password",
        grade: "Grade 8"
      })
    });
    const cookie = registration.headers.get("set-cookie").split(";")[0];
    assert.equal(registration.status, 201);

    const image = Buffer.alloc(24);
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]).copy(image, 0);
    image.writeUInt32BE(13, 8);
    image.write("IHDR", 12, "ascii");
    image.writeUInt32BE(1, 16);
    image.writeUInt32BE(1, 20);
    const body = JSON.stringify({
      imageData: image.toString("base64"),
      mimeType: "image/png",
      question: "Solve 2 + 2"
    });
    const markPhoto = () => fetch(`${url}/api/student/math-marker`, {
      method: "POST",
      headers: { "content-type": "application/json", cookie },
      body
    });
    const failedMarking = await markPhoto();
    assert.equal(failedMarking.status, 502);
    assert.match((await failedMarking.json()).error, /No points were awarded/);

    const successfulMarking = await markPhoto();
    const successResult = await successfulMarking.json();
    assert.equal(successfulMarking.status, 200);
    assert.equal(successResult.feedback, "Good work. Score: 8/10.");
    assert.equal(successResult.pointsAwarded, 15);
    assert.equal(successResult.progress.points, 15);
    assert.doesNotMatch(JSON.stringify(successResult), /test-only-gemini-key/);

    const repeatedMarking = await markPhoto();
    const repeatedResult = await repeatedMarking.json();
    assert.equal(repeatedMarking.status, 200);
    assert.equal(repeatedResult.awarded, false);
    assert.equal(repeatedResult.pointsAwarded, 0);
    assert.equal(repeatedResult.progress.points, 15);
    assert.equal(upstreamRequests, 3);
  } finally {
    await new Promise(resolve => instanceServer.close(resolve));
    instance.close();
  }
});

test("expired quiz attempts cannot be submitted", async () => {
  const dataDirectory = fs.mkdtempSync(path.join(os.tmpdir(), "learning-with-joseph-quiz-expiry-"));
  const dbPath = path.join(dataDirectory, "app.sqlite");
  const instance = createApp({ dbPath, env: { NODE_ENV: "test" } });
  const instanceServer = instance.app.listen(0, "127.0.0.1");
  await once(instanceServer, "listening");

  try {
    const url = `http://127.0.0.1:${instanceServer.address().port}`;
    const registration = await fetch(`${url}/api/auth/register`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        username: "Expired Attempt Learner",
        password: "expired-attempt-test-password",
        grade: "Grade 7"
      })
    });
    const cookie = registration.headers.get("set-cookie").split(";")[0];
    assert.equal(registration.status, 201);

    const start = await fetch(`${url}/api/student/quizzes/starter/start`, {
      method: "POST",
      headers: { "content-type": "application/json", cookie },
      body: JSON.stringify({})
    });
    const challenge = await start.json();
    assert.equal(start.status, 200);

    const expiredDatabase = new DatabaseSync(dbPath);
    expiredDatabase.prepare("UPDATE quiz_attempts SET expires_at = 0").run();
    expiredDatabase.close();

    const submit = await fetch(`${url}/api/student/quizzes/starter/submit`, {
      method: "POST",
      headers: { "content-type": "application/json", cookie },
      body: JSON.stringify({
        attemptId: challenge.attemptId,
        answers: STARTER_COMPUTING_QUESTIONS.map(question => question.ans)
      })
    });
    assert.equal(submit.status, 409);
  } finally {
    await new Promise(resolve => instanceServer.close(resolve));
    instance.close();
    fs.rmSync(dataDirectory, { recursive: true, force: true });
  }
});

test("changing or disabling admin credentials revokes existing admin sessions", async () => {
  const dataDirectory = fs.mkdtempSync(path.join(os.tmpdir(), "learning-with-joseph-admin-test-"));
  const dbPath = path.join(dataDirectory, "app.sqlite");
  let instance = createApp({
    dbPath,
    env: {
      ADMIN_USERNAME: "Admin One",
      ADMIN_PASSWORD: "original-test-admin-password",
      NODE_ENV: "test"
    }
  });
  let instanceServer = instance.app.listen(0, "127.0.0.1");
  await once(instanceServer, "listening");

  try {
    const url = `http://127.0.0.1:${instanceServer.address().port}`;
    const login = await fetch(`${url}/api/admin/login`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ username: "Admin One", password: "original-test-admin-password" })
    });
    const cookie = login.headers.get("set-cookie").split(";")[0];
    assert.equal(login.status, 200);

    await new Promise(resolve => instanceServer.close(resolve));
    instance.close();
    instance = null;
    instance = createApp({
      dbPath,
      env: {
        ADMIN_USERNAME: "Admin Two",
        ADMIN_PASSWORD: "replacement-test-admin-password",
        NODE_ENV: "test"
      }
    });
    instanceServer = instance.app.listen(0, "127.0.0.1");
    await once(instanceServer, "listening");

    const restartedUrl = `http://127.0.0.1:${instanceServer.address().port}`;
    const oldSession = await fetch(`${restartedUrl}/api/auth/me`, { headers: { cookie } });
    assert.equal((await oldSession.json()).user, null);

    const oldCredential = await fetch(`${restartedUrl}/api/admin/login`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ username: "Admin One", password: "original-test-admin-password" })
    });
    assert.equal(oldCredential.status, 401);
  } finally {
    if (instanceServer.listening) await new Promise(resolve => instanceServer.close(resolve));
    if (instance) instance.close();
    fs.rmSync(dataDirectory, { recursive: true, force: true });
  }
});

test("production rate limits distinguish client IPs behind the hosting proxy", async () => {
  const instance = createApp({ dbPath: ":memory:", env: { NODE_ENV: "production" } });
  const instanceServer = instance.app.listen(0, "127.0.0.1");
  await once(instanceServer, "listening");

  try {
    const url = `http://127.0.0.1:${instanceServer.address().port}/api/auth/register`;
    const registerFrom = ip => fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-forwarded-for": ip
      },
      body: JSON.stringify({ username: "", password: "", grade: "Grade 7" })
    });

    for (let attempt = 0; attempt < 10; attempt += 1) {
      assert.equal((await registerFrom("198.51.100.10")).status, 400);
    }
    assert.equal((await registerFrom("198.51.100.10")).status, 429);
    assert.equal((await registerFrom("198.51.100.11")).status, 400);
  } finally {
    await new Promise(resolve => instanceServer.close(resolve));
    instance.close();
  }
});

test("SQLite accounts, legacy balances, and awarded progress survive a server restart", async () => {
  const dataDirectory = fs.mkdtempSync(path.join(os.tmpdir(), "learning-with-joseph-db-test-"));
  const dbPath = path.join(dataDirectory, "app.sqlite");
  let instance = createApp({ dbPath, env: { NODE_ENV: "test" } });
  let instanceServer = instance.app.listen(0, "127.0.0.1");
  await once(instanceServer, "listening");
  const url = `http://127.0.0.1:${instanceServer.address().port}`;

  try {
    const registration = await fetch(`${url}/api/auth/register`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        username: "Persistent Learner",
        password: "persistent-test-password",
        grade: "Grade 7"
      })
    });
    const registrationBody = await registration.json();
    const cookie = registration.headers.get("set-cookie").split(";")[0];
    assert.equal(registration.status, 201);

    const saveProgress = await fetch(`${url}/api/student/progress`, {
      method: "PUT",
      headers: { "content-type": "application/json", cookie },
      body: JSON.stringify({ points: 25, starterDone: true, completedTasks: ["starter"] })
    });
    assert.equal(saveProgress.status, 400);

    const starterChallengeResponse = await fetch(`${url}/api/student/quizzes/starter/start`, {
      method: "POST",
      headers: { "content-type": "application/json", cookie },
      body: JSON.stringify({})
    });
    assert.equal(starterChallengeResponse.status, 200);
    const starterChallenge = await starterChallengeResponse.json();
    const starterQuiz = await fetch(`${url}/api/student/quizzes/starter/submit`, {
      method: "POST",
      headers: { "content-type": "application/json", cookie },
      body: JSON.stringify({ attemptId: starterChallenge.attemptId, answers: [0, 0, 0, 0, 1] })
    });
    assert.equal(starterQuiz.status, 200);
    assert.equal((await starterQuiz.json()).progress.points, 25);

    await new Promise(resolve => instanceServer.close(resolve));
    instance.close();
    instance = null;

    const legacyDatabase = new DatabaseSync(dbPath);
    legacyDatabase.prepare(`
      UPDATE users
      SET points = 125, starter_done = 1, completed_tasks = ?
      WHERE id = ?
    `).run(JSON.stringify([
      "legacy-task",
      "computing-starter-quiz",
      "topic:Grade 7:Computing:1. Computer Fundamentals and Hardware"
    ]), registrationBody.user.id);
    legacyDatabase.close();

    instance = createApp({ dbPath, env: { NODE_ENV: "test" } });
    instanceServer = instance.app.listen(0, "127.0.0.1");
    await once(instanceServer, "listening");
    const restartedUrl = `http://127.0.0.1:${instanceServer.address().port}`;
    const restored = await fetch(`${restartedUrl}/api/auth/me`, { headers: { cookie } });
    const restoredBody = await restored.json();
    assert.equal(restoredBody.user.id, registrationBody.user.id);
    assert.equal(restoredBody.user.points, 125);
    assert.equal(restoredBody.user.starterDone, true);
    assert.deepEqual(restoredBody.user.completedTasks, [
      "legacy-task",
      "computing-starter-quiz",
      "topic:Grade 7:Computing:1. Computer Fundamentals and Hardware"
    ]);

    const legacyTopicChallengeResponse = await fetch(`${restartedUrl}/api/student/quizzes/topic/start`, {
      method: "POST",
      headers: { "content-type": "application/json", cookie },
      body: JSON.stringify({
        grade: "Grade 7",
        subject: "Computing",
        topicIndex: 0
      })
    });
    assert.equal(legacyTopicChallengeResponse.status, 200);
    const legacyTopicChallenge = await legacyTopicChallengeResponse.json();
    const legacyTopicQuestions = generateUniqueTopicQuestions(
      "Grade 7",
      "Computing",
      GES_CURRICULUM["Grade 7"].Computing[0],
      0
    );
    const repeatedLegacyTopic = await fetch(`${restartedUrl}/api/student/quizzes/topic/submit`, {
      method: "POST",
      headers: { "content-type": "application/json", cookie },
      body: JSON.stringify({
        attemptId: legacyTopicChallenge.attemptId,
        answers: legacyTopicQuestions.objectives.map(question => question.ans),
        theoryAnswers: ["answer one", "answer two", "", "", ""]
      })
    });
    const repeatedLegacyTopicBody = await repeatedLegacyTopic.json();
    assert.equal(repeatedLegacyTopicBody.awarded, false);
    assert.equal(repeatedLegacyTopicBody.progress.points, 125);

    const forgedPoints = await fetch(`${restartedUrl}/api/student/progress`, {
      method: "PUT",
      headers: { "content-type": "application/json", cookie },
      body: JSON.stringify({ points: 999999, starterDone: false, completedTasks: [] })
    });
    assert.equal(forgedPoints.status, 400);
    const unchangedLegacyBalance = await fetch(`${restartedUrl}/api/student/progress`, { headers: { cookie } });
    assert.equal((await unchangedLegacyBalance.json()).progress.points, 125);
  } finally {
    if (instanceServer.listening) await new Promise(resolve => instanceServer.close(resolve));
    if (instance) instance.close();
    fs.rmSync(dataDirectory, { recursive: true, force: true });
  }
});
