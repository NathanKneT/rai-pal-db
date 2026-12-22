import { defineMod } from "../mod.ts";

export default defineMod("cloudpunk-vrevival", () => ({
	tags: ["game-specific-vr"],
	gameIds: {
		Steam: ["746850", "1291400", "1536370", "1643930"],
		Gog: ["2048907635", "1278776338", "1875880403", "1897092010", "1940486602"],
	},
	title: "Cloudpunk VRevival",
	author: "NathanKneT",
	website: "https://github.com/NathanKneT/CloudpunkVRevival",
	description:
		"Cloudpunk VR mod with full motion controls. Early version, base game only.",
}));
