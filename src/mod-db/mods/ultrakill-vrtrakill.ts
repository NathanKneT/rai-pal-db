import { defineMod } from "../mod.ts";

export default defineMod("ultrakill-vrtrakill", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["1229490", "1230260"],
		Gog: ["1476171749", "1096258712"],
	},
	title: "VRTRAKILL",
	author: "NathanKneT",
	website: "https://github.com/NathanKneT/VRTRAKILL",
	description:
		"ULTRAKILL VR mod with full motion controls. Works on the current Steam version, no downgrade.",
}));
