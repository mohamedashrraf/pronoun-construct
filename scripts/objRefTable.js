const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Plugins.Button,
		C3.Plugins.Text,
		C3.Plugins.Button.Cnds.OnClicked,
		C3.JavaScriptInEvents.EventSheet1_Event1_Act1
	];
};
self.C3_JsPropNameTable = [
	{Sprite: 0},
	{btn1: 0},
	{btn2: 0},
	{btn3: 0},
	{btn4: 0},
	{resultText: 0}
];

self.InstanceType = {
	Sprite: class extends self.ISpriteInstance {},
	btn1: class extends self.IButtonInstance {},
	btn2: class extends self.IButtonInstance {},
	btn3: class extends self.IButtonInstance {},
	btn4: class extends self.IButtonInstance {},
	resultText: class extends self.ITextInstance {}
}