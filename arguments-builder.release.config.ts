import { type ArgumentItem, defineConfig } from "@nsnanocat/arguments-builder";
import * as fields from "./arguments-builder.full.config.ts";
import metadata from "./template/boxjs.panels.json" with { type: "json" };

const preferencePanes = [
	{
		path: "./dist/DualSubs.Universal.PreferencePanes.json",
		scope: "@DualSubs.Universal.Settings",
		app: { ...metadata.apps.find(app => app.id === "DualSubs.Universal"), id: "DualSubs.Universal", cachePath: "@DualSubs.Composite.Caches" },
	},
	{
		path: "./dist/DualSubs.Composite.PreferencePanes.json",
		scope: "@DualSubs.Composite.Settings",
		app: { ...metadata.apps.find(app => app.id === "DualSubs.Composite"), id: "DualSubs.Composite" },
	},
	{
		path: "./dist/DualSubs.Translate.PreferencePanes.json",
		scope: "@DualSubs.Translate.Settings",
		app: { ...metadata.apps.find(app => app.id === "DualSubs.Translate"), id: "DualSubs.Translate" },
	},
	{
		path: "./dist/DualSubs.External.PreferencePanes.json",
		scope: "@DualSubs.External.Settings",
		app: { ...metadata.apps.find(app => app.id === "DualSubs.External"), id: "DualSubs.External" },
	},
	{
		path: "./dist/DualSubs.API.Translate.PreferencePanes.json",
		scope: "@DualSubs.API.Settings",
		app: { ...metadata.apps.find(app => app.id === "DualSubs.API.Translate"), id: "DualSubs.API.Translate", resetPaths: ["@DualSubs.API.Settings.GoogleCloud", "@DualSubs.API.Settings.Microsoft", "@DualSubs.API.Settings.DeepL"] },
	},
];

/**
 * 仅在指定面板显示字段。Show fields only in the named pane.
 * @param id 面板标识 / Pane ID
 * @param items 字段 / Fields
 * @returns 带互斥规则的字段 / Fields with mutually exclusive targets
 */
function only(id: string, ...items: ArgumentItem[]): ArgumentItem[] {
	const exclude: ArgumentItem["exclude"] = ["surge", "loon", "boxjs", "dts"];
	for (const { app } of preferencePanes) {
		if (app.id !== id) exclude.push(`preferences:${app.id}`);
	}
	return items.map(item => ({ ...item, exclude }));
}

const args: ArgumentItem[] = [
	...fields.moduleArgs.map((field): ArgumentItem => ({ ...field, exclude: [...(field.exclude ?? []), "preferences"] })),
	...only("DualSubs.Universal",
		fields.argTypes,
		fields.panelUniversalLanguages0,
		fields.panelUniversalLanguages1,
		fields.panelUniversalLogLevel,
	),
	...only("DualSubs.Composite",
		fields.panelCompositeCacheSize,
		fields.panelCompositePosition,
		fields.panelCompositeOffset,
		fields.panelCompositeTolerance,
	),
	...only("DualSubs.Translate",
		fields.panelTranslateVendor,
		fields.panelTranslateShowOnly,
		fields.panelTranslatePosition,
		fields.panelTranslateMethod,
		fields.panelTranslateTimes,
		fields.panelTranslateInterval,
		fields.panelTranslateExponential,
	),
	...only("DualSubs.External",
		fields.panelExternalLrcVendor,
		fields.panelExternalCacheSize,
	),
	...only("DualSubs.API.Translate",
		fields.panelAPITranslateGoogleCloudVersion,
		fields.panelAPITranslateGoogleCloudMode,
		fields.panelAPITranslateGoogleCloudAuth,
		fields.panelAPITranslateMicrosoftVersion,
		fields.panelAPITranslateMicrosoftMode,
		fields.panelAPITranslateMicrosoftRegion,
		fields.panelAPITranslateMicrosoftAuth,
		fields.panelAPITranslateDeepLVersion,
		fields.panelAPITranslateDeepLAuth,
	),
];

export default defineConfig({
	output: {
		surge: {
			path: "./dist/DualSubs.Universal.sgmodule",
			transformEgern: {
				path: "./dist/DualSubs.Universal.yaml"
			}
		},
		loon: {
			path: "./dist/DualSubs.Universal.lpx"
		},
		customItems: [
			{
				path: "./dist/DualSubs.Universal.stoverride",
				template: "./template/stash.handlebars"
			},
			{
				path: "./dist/DualSubs.Universal.snippet",
				template: "./template/quantumultx.handlebars"
			},
			{
				path: "./dist/DualSubs.Universal.srmodule",
				template: "./template/shadowrocket.handlebars"
			}
		],
		boxjs: {
			path: "./dist/boxjs.settings.json",
			scope: "@DualSubs.Universal.Settings"
		},
		preferencePanes,
	},
	args,
});
