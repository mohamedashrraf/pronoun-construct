// Import any other script files here, e.g.:
// import * as myModule from "./mymodule.js";

runOnStartup(async runtime =>
{
	runtime.addEventListener("beforeprojectstart", () => OnBeforeProjectStart(runtime));
});

async function OnBeforeProjectStart(runtime)
{
	setupPronounQuiz(runtime);
	runtime.addEventListener("tick", () => Tick(runtime));
}

function Tick(runtime)
{
	// يمكن تركها فارغة
}

// 🧠 الدالة الرئيسية
function setupPronounQuiz(runtime) {

	// المراجع
	const btn1 = runtime.objects.btn1.getFirstInstance();
	const btn2 = runtime.objects.btn2.getFirstInstance();
	const btn3 = runtime.objects.btn3.getFirstInstance();
	const btn4 = runtime.objects.btn4.getFirstInstance();
	const resultText = runtime.objects.resultText.getFirstInstance();

	// ✅ تعيين النصوص الظاهرة على الأزرار عند بدء التشغيل
	btn1.text = "He";
	btn2.text = "She";
	btn3.text = "It";
	btn4.text = "They";

	// الإجابة الصحيحة
	const correctAnswer = "She";

	// دالة فحص الإجابة
	function checkAnswer(answer) {
		if (answer === correctAnswer) {
			resultText.text = "✅ Correct! She is the right pronoun.";
			resultText.color = "rgb(0, 180, 0)"; // أخضر
		} else {
			resultText.text = "❌ Try again.";
			resultText.color = "rgb(200, 0, 0)"; // أحمر
		}
	}

	// الأحداث عند الضغط
	btn1.addEventListener("click", () => checkAnswer("He"));
	btn2.addEventListener("click", () => checkAnswer("She"));
	btn3.addEventListener("click", () => checkAnswer("It"));
	btn4.addEventListener("click", () => checkAnswer("They"));

	// نص البداية
	resultText.text = "Choose the correct pronoun";
	resultText.color = "rgb(255,255,255)";
}
