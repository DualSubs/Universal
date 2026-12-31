import { type ArgumentItem, defineConfig } from "@nsnanocat/arguments-builder";
import * as fields from "./arguments-builder.full.config.ts";
import metadata from "./template/boxjs.panels.dev.json" with { type: "json" };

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
		app: { ...metadata.apps.find(app => app.id === "DualSubs.API.Translate"), id: "DualSubs.API.Translate", resetPaths: ["@DualSubs.API.Settings.GoogleCloud", "@DualSubs.API.Settings.Microsoft", "@DualSubs.API.Settings.DeepL", "@DualSubs.API.Settings.DeepLX"] },
	},
	{
		path: "./dist/DualSubs.API.External.PreferencePanes.json",
		scope: "@DualSubs.API.Settings",
		app: { ...metadata.apps.find(app => app.id === "DualSubs.API.External"), id: "DualSubs.API.External", resetPaths: ["@DualSubs.API.Settings.NeteaseMusic", "@DualSubs.API.Settings.URL"] },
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
	...fields.moduleArgs.map((field): ArgumentItem => ({ ...field, exclude: fields.typeFields.some(item => item.key === field.key) ? [...(field.exclude ?? []), "preferences", "dts"] : [...(field.exclude ?? []), "preferences"] })),
	...fields.typeFields.map((field): ArgumentItem => ({ ...field, exclude: ["surge", "loon", "boxjs", "preferences"] })),
	...only("DualSubs.Universal",
		fields.panelUniversalTypesDev,
		fields.panelUniversalLanguages0Dev,
		fields.panelUniversalLanguages1Dev,
		fields.panelUniversalLogLevel,
	),
	...only("DualSubs.Composite",
		fields.panelCompositeCacheSize,
		fields.panelCompositePosition,
		fields.panelCompositeOffset,
		fields.panelCompositeTolerance,
	),
	...only("DualSubs.Translate",
		fields.panelTranslateVendorDev,
		fields.panelTranslateShowOnly,
		fields.panelTranslatePosition,
		fields.panelTranslateMethod,
		fields.panelTranslateTimes,
		fields.panelTranslateInterval,
		fields.panelTranslateExponential,
		fields.panelTranslateCacheSizeDev,
	),
	...only("DualSubs.External",
		fields.panelExternalSubVendorDev,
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
		fields.panelAPITranslateDeepLXEndpointDev,
		fields.panelAPITranslateDeepLXAuthDev,
	),
	...only("DualSubs.API.External",
		fields.panelAPIExternalNeteaseMusicPhoneNumberDev,
		fields.panelAPIExternalNeteaseMusicPasswordDev,
		fields.panelAPIExternalURLDev,
	),
];

export default defineConfig({
	output: {
		dts: { isExported: true, path: "./src/types.d.ts" },
		preferencePanes,
		surge: {
			path: "./dist/DualSubs.Universal.dev.sgmodule",
			template: "./template/surge.dev.handlebars",
			transformEgern: {
				path: "./dist/DualSubs.Universal.dev.yaml"
			}
		},
		loon: {
			path: "./dist/DualSubs.Universal.dev.lpx",
			template: "./template/loon.dev.handlebars"
		},
		customItems: [
			{
				path: "./dist/DualSubs.Universal.dev.stoverride",
				template: "./template/stash.dev.handlebars"
			},
			{
				path: "./dist/DualSubs.Universal.dev.snippet",
				template: "./template/quantumultx.dev.handlebars"
			},
			{
				path: "./dist/DualSubs.Universal.dev.srmodule",
				template: "./template/shadowrocket.dev.handlebars"
			}
		],
	},
	args,
});
