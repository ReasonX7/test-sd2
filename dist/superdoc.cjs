Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const require_rolldown_runtime = require("./chunks/rolldown-runtime-Dp2H1eGw.cjs");
const require_src = require("./chunks/src-CkKffFFb.cjs");
const require_SuperConverter = require("./chunks/SuperConverter-C2zD_UZR.cjs");
const require_jszip = require("./chunks/jszip-DCT9QYaK.cjs");
require("./chunks/xml-js--DznO7Gk.cjs");
const require_uuid = require("./chunks/uuid-BZOhSkTa.cjs");
require("./chunks/constants-7MkJJnfa.cjs");
require("./chunks/unified-DA-tNq8-.cjs");
const require_DocxZipper = require("./chunks/DocxZipper-DbPdgm8h.cjs");
const require_vue = require("./chunks/vue-V44NGEDR.cjs");
const require__plugin_vue_export_helper = require("./chunks/_plugin-vue_export-helper-8HvmX3k_.cjs");
const require_eventemitter3 = require("./chunks/eventemitter3-DDQ4vyVf.cjs");
const require_zipper = require("./chunks/zipper-Dss5pJwR.cjs");
const require_blank_docx = require("./chunks/blank-docx-LXaVp5-o.cjs");
let yjs = require("yjs");
yjs = require_rolldown_runtime.__toESM(yjs);
let __hocuspocus_provider = require("@hocuspocus/provider");
function compareVersions(version1, version2) {
	const v1Parts = version1.split(".").map(Number);
	const v2Parts = version2.split(".").map(Number);
	for (let i = 0; i < Math.max(v1Parts.length, v2Parts.length); i++) {
		const v1 = v1Parts[i] || 0;
		const v2 = v2Parts[i] || 0;
		if (v1 > v2) return 1;
		if (v1 < v2) return -1;
	}
	return 0;
}
require_jszip.init_dist();
require_jszip.init_dist$1();
function hasUser(entry) {
	return entry[1].user !== void 0;
}
const awarenessStatesToArray = (context, states) => {
	const seenUsers = /* @__PURE__ */ new Set();
	return Array.from(states.entries()).filter(hasUser).filter(([, value]) => {
		const userEmail = value.user.email;
		if (seenUsers.has(userEmail)) return false;
		seenUsers.add(userEmail);
		return true;
	}).map(([key, value]) => {
		const email = value.user.email;
		let color = context.userColorMap.get(email);
		if (!color) {
			color = value.user.color || (context.config.colors.length > 0 ? context.config.colors[context.colorIndex % context.config.colors.length] : void 0);
			context.userColorMap.set(email, color);
			context.colorIndex++;
		}
		return {
			clientId: key,
			...value.user,
			color
		};
	});
};
const shuffleArray = (array) => {
	for (let i = array.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[array[i], array[j]] = [array[j], array[i]];
	}
	return array;
};
const getSchemaIntrospection = async (options = {}) => {
	const { editor, extensions, mode = "docx" } = options;
	if (editor) return editor.getSchemaSummaryJSON();
	const tempEditor = new require_src.Editor({
		extensions: Array.isArray(extensions) && extensions.length ? extensions : mode === "docx" ? require_src.getStarterExtensions() : require_src.getRichTextExtensions(),
		mode,
		isHeadless: true,
		deferDocumentLoad: true,
		telemetry: { enabled: false }
	});
	try {
		return await tempEditor.getSchemaSummaryJSON();
	} finally {
		if (typeof tempEditor.destroy === "function") tempEditor.destroy();
	}
};
var isVue2 = false;
function set(target, key, val) {
	if (Array.isArray(target)) {
		target.length = Math.max(target.length, key);
		target.splice(key, 1, val);
		return val;
	}
	target[key] = val;
	return val;
}
function del(target, key) {
	if (Array.isArray(target)) {
		target.splice(key, 1);
		return;
	}
	delete target[key];
}
function getDevtoolsGlobalHook() {
	return getTarget().__VUE_DEVTOOLS_GLOBAL_HOOK__;
}
function getTarget() {
	return typeof navigator !== "undefined" && typeof window !== "undefined" ? window : typeof globalThis !== "undefined" ? globalThis : {};
}
const isProxyAvailable = typeof Proxy === "function";
const HOOK_SETUP = "devtools-plugin:setup";
const HOOK_PLUGIN_SETTINGS_SET = "plugin:settings:set";
var supported;
var perf;
function isPerformanceSupported() {
	var _a;
	if (supported !== void 0) return supported;
	if (typeof window !== "undefined" && window.performance) {
		supported = true;
		perf = window.performance;
	} else if (typeof globalThis !== "undefined" && ((_a = globalThis.perf_hooks) === null || _a === void 0 ? void 0 : _a.performance)) {
		supported = true;
		perf = globalThis.perf_hooks.performance;
	} else supported = false;
	return supported;
}
function now$1() {
	return isPerformanceSupported() ? perf.now() : Date.now();
}
var ApiProxy = class {
	constructor(plugin, hook) {
		this.target = null;
		this.targetQueue = [];
		this.onQueue = [];
		this.plugin = plugin;
		this.hook = hook;
		const defaultSettings = {};
		if (plugin.settings) for (const id in plugin.settings) defaultSettings[id] = plugin.settings[id].defaultValue;
		const localSettingsSaveId = `__vue-devtools-plugin-settings__${plugin.id}`;
		let currentSettings = Object.assign({}, defaultSettings);
		try {
			const raw = localStorage.getItem(localSettingsSaveId);
			const data = JSON.parse(raw);
			Object.assign(currentSettings, data);
		} catch (e) {}
		this.fallbacks = {
			getSettings() {
				return currentSettings;
			},
			setSettings(value) {
				try {
					localStorage.setItem(localSettingsSaveId, JSON.stringify(value));
				} catch (e) {}
				currentSettings = value;
			},
			now() {
				return now$1();
			}
		};
		if (hook) hook.on(HOOK_PLUGIN_SETTINGS_SET, (pluginId, value) => {
			if (pluginId === this.plugin.id) this.fallbacks.setSettings(value);
		});
		this.proxiedOn = new Proxy({}, { get: (_target, prop) => {
			if (this.target) return this.target.on[prop];
			else return (...args) => {
				this.onQueue.push({
					method: prop,
					args
				});
			};
		} });
		this.proxiedTarget = new Proxy({}, { get: (_target, prop) => {
			if (this.target) return this.target[prop];
			else if (prop === "on") return this.proxiedOn;
			else if (Object.keys(this.fallbacks).includes(prop)) return (...args) => {
				this.targetQueue.push({
					method: prop,
					args,
					resolve: () => {}
				});
				return this.fallbacks[prop](...args);
			};
			else return (...args) => {
				return new Promise((resolve) => {
					this.targetQueue.push({
						method: prop,
						args,
						resolve
					});
				});
			};
		} });
	}
	async setRealTarget(target) {
		this.target = target;
		for (const item of this.onQueue) this.target.on[item.method](...item.args);
		for (const item of this.targetQueue) item.resolve(await this.target[item.method](...item.args));
	}
};
function setupDevtoolsPlugin(pluginDescriptor, setupFn) {
	const descriptor = pluginDescriptor;
	const target = getTarget();
	const hook = getDevtoolsGlobalHook();
	const enableProxy = isProxyAvailable && descriptor.enableEarlyProxy;
	if (hook && (target.__VUE_DEVTOOLS_PLUGIN_API_AVAILABLE__ || !enableProxy)) hook.emit(HOOK_SETUP, pluginDescriptor, setupFn);
	else {
		const proxy = enableProxy ? new ApiProxy(descriptor, hook) : null;
		(target.__VUE_DEVTOOLS_PLUGINS__ = target.__VUE_DEVTOOLS_PLUGINS__ || []).push({
			pluginDescriptor: descriptor,
			setupFn,
			proxy
		});
		if (proxy) setupFn(proxy.proxiedTarget);
	}
}
var activePinia;
var setActivePinia = (pinia) => activePinia = pinia;
var piniaSymbol = require_jszip.process$1.env.NODE_ENV !== "production" ? Symbol("pinia") : Symbol();
function isPlainObject(o) {
	return o && typeof o === "object" && Object.prototype.toString.call(o) === "[object Object]" && typeof o.toJSON !== "function";
}
var MutationType;
(function(MutationType$1) {
	MutationType$1["direct"] = "direct";
	MutationType$1["patchObject"] = "patch object";
	MutationType$1["patchFunction"] = "patch function";
})(MutationType || (MutationType = {}));
var IS_CLIENT = typeof window !== "undefined";
var _global = /* @__PURE__ */ (() => typeof window === "object" && window.window === window ? window : typeof self === "object" && self.self === self ? self : typeof require_jszip.global === "object" && require_jszip.global.global === require_jszip.global ? require_jszip.global : typeof globalThis === "object" ? globalThis : { HTMLElement: null })();
function bom(blob, { autoBom = false } = {}) {
	if (autoBom && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(blob.type)) return new Blob([String.fromCharCode(65279), blob], { type: blob.type });
	return blob;
}
function download(url, name, opts) {
	const xhr = new XMLHttpRequest();
	xhr.open("GET", url);
	xhr.responseType = "blob";
	xhr.onload = function() {
		saveAs(xhr.response, name, opts);
	};
	xhr.onerror = function() {
		console.error("could not download file");
	};
	xhr.send();
}
function corsEnabled(url) {
	const xhr = new XMLHttpRequest();
	xhr.open("HEAD", url, false);
	try {
		xhr.send();
	} catch (e) {}
	return xhr.status >= 200 && xhr.status <= 299;
}
function click(node) {
	try {
		node.dispatchEvent(new MouseEvent("click"));
	} catch (e) {
		const evt = document.createEvent("MouseEvents");
		evt.initMouseEvent("click", true, true, window, 0, 0, 0, 80, 20, false, false, false, false, 0, null);
		node.dispatchEvent(evt);
	}
}
var _navigator = typeof navigator === "object" ? navigator : { userAgent: "" };
var isMacOSWebView = /* @__PURE__ */ (() => /Macintosh/.test(_navigator.userAgent) && /AppleWebKit/.test(_navigator.userAgent) && !/Safari/.test(_navigator.userAgent))();
var saveAs = !IS_CLIENT ? () => {} : typeof HTMLAnchorElement !== "undefined" && "download" in HTMLAnchorElement.prototype && !isMacOSWebView ? downloadSaveAs : "msSaveOrOpenBlob" in _navigator ? msSaveAs : fileSaverSaveAs;
function downloadSaveAs(blob, name = "download", opts) {
	const a = document.createElement("a");
	a.download = name;
	a.rel = "noopener";
	if (typeof blob === "string") {
		a.href = blob;
		if (a.origin !== location.origin) if (corsEnabled(a.href)) download(blob, name, opts);
		else {
			a.target = "_blank";
			click(a);
		}
		else click(a);
	} else {
		a.href = URL.createObjectURL(blob);
		setTimeout(function() {
			URL.revokeObjectURL(a.href);
		}, 4e4);
		setTimeout(function() {
			click(a);
		}, 0);
	}
}
function msSaveAs(blob, name = "download", opts) {
	if (typeof blob === "string") if (corsEnabled(blob)) download(blob, name, opts);
	else {
		const a = document.createElement("a");
		a.href = blob;
		a.target = "_blank";
		setTimeout(function() {
			click(a);
		});
	}
	else navigator.msSaveOrOpenBlob(bom(blob, opts), name);
}
function fileSaverSaveAs(blob, name, opts, popup) {
	popup = popup || open("", "_blank");
	if (popup) popup.document.title = popup.document.body.innerText = "downloading...";
	if (typeof blob === "string") return download(blob, name, opts);
	const force = blob.type === "application/octet-stream";
	const isSafari = /constructor/i.test(String(_global.HTMLElement)) || "safari" in _global;
	const isChromeIOS = /CriOS\/[\d]+/.test(navigator.userAgent);
	if ((isChromeIOS || force && isSafari || isMacOSWebView) && typeof FileReader !== "undefined") {
		const reader = new FileReader();
		reader.onloadend = function() {
			let url = reader.result;
			if (typeof url !== "string") {
				popup = null;
				throw new Error("Wrong reader.result type");
			}
			url = isChromeIOS ? url : url.replace(/^data:[^;]*;/, "data:attachment/file;");
			if (popup) popup.location.href = url;
			else location.assign(url);
			popup = null;
		};
		reader.readAsDataURL(blob);
	} else {
		const url = URL.createObjectURL(blob);
		if (popup) popup.location.assign(url);
		else location.href = url;
		popup = null;
		setTimeout(function() {
			URL.revokeObjectURL(url);
		}, 4e4);
	}
}
function toastMessage(message, type) {
	const piniaMessage = "🍍 " + message;
	if (typeof __VUE_DEVTOOLS_TOAST__ === "function") __VUE_DEVTOOLS_TOAST__(piniaMessage, type);
	else if (type === "error") console.error(piniaMessage);
	else if (type === "warn") console.warn(piniaMessage);
	else console.log(piniaMessage);
}
function isPinia(o) {
	return "_a" in o && "install" in o;
}
function checkClipboardAccess() {
	if (!("clipboard" in navigator)) {
		toastMessage(`Your browser doesn't support the Clipboard API`, "error");
		return true;
	}
}
function checkNotFocusedError(error) {
	if (error instanceof Error && error.message.toLowerCase().includes("document is not focused")) {
		toastMessage("You need to activate the \"Emulate a focused page\" setting in the \"Rendering\" panel of devtools.", "warn");
		return true;
	}
	return false;
}
async function actionGlobalCopyState(pinia) {
	if (checkClipboardAccess()) return;
	try {
		await navigator.clipboard.writeText(JSON.stringify(pinia.state.value));
		toastMessage("Global state copied to clipboard.");
	} catch (error) {
		if (checkNotFocusedError(error)) return;
		toastMessage(`Failed to serialize the state. Check the console for more details.`, "error");
		console.error(error);
	}
}
async function actionGlobalPasteState(pinia) {
	if (checkClipboardAccess()) return;
	try {
		loadStoresState(pinia, JSON.parse(await navigator.clipboard.readText()));
		toastMessage("Global state pasted from clipboard.");
	} catch (error) {
		if (checkNotFocusedError(error)) return;
		toastMessage(`Failed to deserialize the state from clipboard. Check the console for more details.`, "error");
		console.error(error);
	}
}
async function actionGlobalSaveState(pinia) {
	try {
		saveAs(new Blob([JSON.stringify(pinia.state.value)], { type: "text/plain;charset=utf-8" }), "pinia-state.json");
	} catch (error) {
		toastMessage(`Failed to export the state as JSON. Check the console for more details.`, "error");
		console.error(error);
	}
}
var fileInput;
function getFileOpener() {
	if (!fileInput) {
		fileInput = document.createElement("input");
		fileInput.type = "file";
		fileInput.accept = ".json";
	}
	function openFile() {
		return new Promise((resolve, reject) => {
			fileInput.onchange = async () => {
				const files = fileInput.files;
				if (!files) return resolve(null);
				const file = files.item(0);
				if (!file) return resolve(null);
				return resolve({
					text: await file.text(),
					file
				});
			};
			fileInput.oncancel = () => resolve(null);
			fileInput.onerror = reject;
			fileInput.click();
		});
	}
	return openFile;
}
async function actionGlobalOpenStateFile(pinia) {
	try {
		const result = await getFileOpener()();
		if (!result) return;
		const { text, file } = result;
		loadStoresState(pinia, JSON.parse(text));
		toastMessage(`Global state imported from "${file.name}".`);
	} catch (error) {
		toastMessage(`Failed to import the state from JSON. Check the console for more details.`, "error");
		console.error(error);
	}
}
function loadStoresState(pinia, state) {
	for (const key in state) {
		const storeState = pinia.state.value[key];
		if (storeState) Object.assign(storeState, state[key]);
		else pinia.state.value[key] = state[key];
	}
}
function formatDisplay(display) {
	return { _custom: { display } };
}
var PINIA_ROOT_LABEL = "🍍 Pinia (root)";
var PINIA_ROOT_ID = "_root";
function formatStoreForInspectorTree(store) {
	return isPinia(store) ? {
		id: PINIA_ROOT_ID,
		label: PINIA_ROOT_LABEL
	} : {
		id: store.$id,
		label: store.$id
	};
}
function formatStoreForInspectorState(store) {
	if (isPinia(store)) {
		const storeNames = Array.from(store._s.keys());
		const storeMap = store._s;
		return {
			state: storeNames.map((storeId) => ({
				editable: true,
				key: storeId,
				value: store.state.value[storeId]
			})),
			getters: storeNames.filter((id) => storeMap.get(id)._getters).map((id) => {
				const store$1 = storeMap.get(id);
				return {
					editable: false,
					key: id,
					value: store$1._getters.reduce((getters, key) => {
						getters[key] = store$1[key];
						return getters;
					}, {})
				};
			})
		};
	}
	const state = { state: Object.keys(store.$state).map((key) => ({
		editable: true,
		key,
		value: store.$state[key]
	})) };
	if (store._getters && store._getters.length) state.getters = store._getters.map((getterName) => ({
		editable: false,
		key: getterName,
		value: store[getterName]
	}));
	if (store._customProperties.size) state.customProperties = Array.from(store._customProperties).map((key) => ({
		editable: true,
		key,
		value: store[key]
	}));
	return state;
}
function formatEventData(events) {
	if (!events) return {};
	if (Array.isArray(events)) return events.reduce((data, event) => {
		data.keys.push(event.key);
		data.operations.push(event.type);
		data.oldValue[event.key] = event.oldValue;
		data.newValue[event.key] = event.newValue;
		return data;
	}, {
		oldValue: {},
		keys: [],
		operations: [],
		newValue: {}
	});
	else return {
		operation: formatDisplay(events.type),
		key: formatDisplay(events.key),
		oldValue: events.oldValue,
		newValue: events.newValue
	};
}
function formatMutationType(type) {
	switch (type) {
		case MutationType.direct: return "mutation";
		case MutationType.patchFunction: return "$patch";
		case MutationType.patchObject: return "$patch";
		default: return "unknown";
	}
}
var isTimelineActive = true;
var componentStateTypes = [];
var MUTATIONS_LAYER_ID = "pinia:mutations";
var INSPECTOR_ID = "pinia";
var { assign: assign$1 } = Object;
var getStoreType = (id) => "🍍 " + id;
function registerPiniaDevtools(app, pinia) {
	setupDevtoolsPlugin({
		id: "dev.esm.pinia",
		label: "Pinia 🍍",
		logo: "https://pinia.vuejs.org/logo.svg",
		packageName: "pinia",
		homepage: "https://pinia.vuejs.org",
		componentStateTypes,
		app
	}, (api) => {
		if (typeof api.now !== "function") toastMessage("You seem to be using an outdated version of Vue Devtools. Are you still using the Beta release instead of the stable one? You can find the links at https://devtools.vuejs.org/guide/installation.html.");
		api.addTimelineLayer({
			id: MUTATIONS_LAYER_ID,
			label: `Pinia 🍍`,
			color: 15064968
		});
		api.addInspector({
			id: INSPECTOR_ID,
			label: "Pinia 🍍",
			icon: "storage",
			treeFilterPlaceholder: "Search stores",
			actions: [
				{
					icon: "content_copy",
					action: () => {
						actionGlobalCopyState(pinia);
					},
					tooltip: "Serialize and copy the state"
				},
				{
					icon: "content_paste",
					action: async () => {
						await actionGlobalPasteState(pinia);
						api.sendInspectorTree(INSPECTOR_ID);
						api.sendInspectorState(INSPECTOR_ID);
					},
					tooltip: "Replace the state with the content of your clipboard"
				},
				{
					icon: "save",
					action: () => {
						actionGlobalSaveState(pinia);
					},
					tooltip: "Save the state as a JSON file"
				},
				{
					icon: "folder_open",
					action: async () => {
						await actionGlobalOpenStateFile(pinia);
						api.sendInspectorTree(INSPECTOR_ID);
						api.sendInspectorState(INSPECTOR_ID);
					},
					tooltip: "Import the state from a JSON file"
				}
			],
			nodeActions: [{
				icon: "restore",
				tooltip: "Reset the state (with \"$reset\")",
				action: (nodeId) => {
					const store = pinia._s.get(nodeId);
					if (!store) toastMessage(`Cannot reset "${nodeId}" store because it wasn't found.`, "warn");
					else if (typeof store.$reset !== "function") toastMessage(`Cannot reset "${nodeId}" store because it doesn't have a "$reset" method implemented.`, "warn");
					else {
						store.$reset();
						toastMessage(`Store "${nodeId}" reset.`);
					}
				}
			}]
		});
		api.on.inspectComponent((payload, ctx) => {
			const proxy = payload.componentInstance && payload.componentInstance.proxy;
			if (proxy && proxy._pStores) {
				const piniaStores = payload.componentInstance.proxy._pStores;
				Object.values(piniaStores).forEach((store) => {
					payload.instanceData.state.push({
						type: getStoreType(store.$id),
						key: "state",
						editable: true,
						value: store._isOptionsAPI ? { _custom: {
							value: require_vue.toRaw(store.$state),
							actions: [{
								icon: "restore",
								tooltip: "Reset the state of this store",
								action: () => store.$reset()
							}]
						} } : Object.keys(store.$state).reduce((state, key) => {
							state[key] = store.$state[key];
							return state;
						}, {})
					});
					if (store._getters && store._getters.length) payload.instanceData.state.push({
						type: getStoreType(store.$id),
						key: "getters",
						editable: false,
						value: store._getters.reduce((getters, key) => {
							try {
								getters[key] = store[key];
							} catch (error) {
								getters[key] = error;
							}
							return getters;
						}, {})
					});
				});
			}
		});
		api.on.getInspectorTree((payload) => {
			if (payload.app === app && payload.inspectorId === INSPECTOR_ID) {
				let stores = [pinia];
				stores = stores.concat(Array.from(pinia._s.values()));
				payload.rootNodes = (payload.filter ? stores.filter((store) => "$id" in store ? store.$id.toLowerCase().includes(payload.filter.toLowerCase()) : PINIA_ROOT_LABEL.toLowerCase().includes(payload.filter.toLowerCase())) : stores).map(formatStoreForInspectorTree);
			}
		});
		globalThis.$pinia = pinia;
		api.on.getInspectorState((payload) => {
			if (payload.app === app && payload.inspectorId === INSPECTOR_ID) {
				const inspectedStore = payload.nodeId === PINIA_ROOT_ID ? pinia : pinia._s.get(payload.nodeId);
				if (!inspectedStore) return;
				if (inspectedStore) {
					if (payload.nodeId !== PINIA_ROOT_ID) globalThis.$store = require_vue.toRaw(inspectedStore);
					payload.state = formatStoreForInspectorState(inspectedStore);
				}
			}
		});
		api.on.editInspectorState((payload, ctx) => {
			if (payload.app === app && payload.inspectorId === INSPECTOR_ID) {
				const inspectedStore = payload.nodeId === PINIA_ROOT_ID ? pinia : pinia._s.get(payload.nodeId);
				if (!inspectedStore) return toastMessage(`store "${payload.nodeId}" not found`, "error");
				const { path } = payload;
				if (!isPinia(inspectedStore)) {
					if (path.length !== 1 || !inspectedStore._customProperties.has(path[0]) || path[0] in inspectedStore.$state) path.unshift("$state");
				} else path.unshift("state");
				isTimelineActive = false;
				payload.set(inspectedStore, path, payload.state.value);
				isTimelineActive = true;
			}
		});
		api.on.editComponentState((payload) => {
			if (payload.type.startsWith("🍍")) {
				const storeId = payload.type.replace(/^🍍\s*/, "");
				const store = pinia._s.get(storeId);
				if (!store) return toastMessage(`store "${storeId}" not found`, "error");
				const { path } = payload;
				if (path[0] !== "state") return toastMessage(`Invalid path for store "${storeId}":\n${path}\nOnly state can be modified.`);
				path[0] = "$state";
				isTimelineActive = false;
				payload.set(store, path, payload.state.value);
				isTimelineActive = true;
			}
		});
	});
}
function addStoreToDevtools(app, store) {
	if (!componentStateTypes.includes(getStoreType(store.$id))) componentStateTypes.push(getStoreType(store.$id));
	setupDevtoolsPlugin({
		id: "dev.esm.pinia",
		label: "Pinia 🍍",
		logo: "https://pinia.vuejs.org/logo.svg",
		packageName: "pinia",
		homepage: "https://pinia.vuejs.org",
		componentStateTypes,
		app,
		settings: { logStoreChanges: {
			label: "Notify about new/deleted stores",
			type: "boolean",
			defaultValue: true
		} }
	}, (api) => {
		const now$2 = typeof api.now === "function" ? api.now.bind(api) : Date.now;
		store.$onAction(({ after, onError, name, args }) => {
			const groupId = runningActionId++;
			api.addTimelineEvent({
				layerId: MUTATIONS_LAYER_ID,
				event: {
					time: now$2(),
					title: "🛫 " + name,
					subtitle: "start",
					data: {
						store: formatDisplay(store.$id),
						action: formatDisplay(name),
						args
					},
					groupId
				}
			});
			after((result) => {
				activeAction = void 0;
				api.addTimelineEvent({
					layerId: MUTATIONS_LAYER_ID,
					event: {
						time: now$2(),
						title: "🛬 " + name,
						subtitle: "end",
						data: {
							store: formatDisplay(store.$id),
							action: formatDisplay(name),
							args,
							result
						},
						groupId
					}
				});
			});
			onError((error) => {
				activeAction = void 0;
				api.addTimelineEvent({
					layerId: MUTATIONS_LAYER_ID,
					event: {
						time: now$2(),
						logType: "error",
						title: "💥 " + name,
						subtitle: "end",
						data: {
							store: formatDisplay(store.$id),
							action: formatDisplay(name),
							args,
							error
						},
						groupId
					}
				});
			});
		}, true);
		store._customProperties.forEach((name) => {
			require_vue.watch(() => require_vue.unref(store[name]), (newValue, oldValue) => {
				api.notifyComponentUpdate();
				api.sendInspectorState(INSPECTOR_ID);
				if (isTimelineActive) api.addTimelineEvent({
					layerId: MUTATIONS_LAYER_ID,
					event: {
						time: now$2(),
						title: "Change",
						subtitle: name,
						data: {
							newValue,
							oldValue
						},
						groupId: activeAction
					}
				});
			}, { deep: true });
		});
		store.$subscribe(({ events, type }, state) => {
			api.notifyComponentUpdate();
			api.sendInspectorState(INSPECTOR_ID);
			if (!isTimelineActive) return;
			const eventData = {
				time: now$2(),
				title: formatMutationType(type),
				data: assign$1({ store: formatDisplay(store.$id) }, formatEventData(events)),
				groupId: activeAction
			};
			if (type === MutationType.patchFunction) eventData.subtitle = "⤵️";
			else if (type === MutationType.patchObject) eventData.subtitle = "🧩";
			else if (events && !Array.isArray(events)) eventData.subtitle = events.type;
			if (events) eventData.data["rawEvent(s)"] = { _custom: {
				display: "DebuggerEvent",
				type: "object",
				tooltip: "raw DebuggerEvent[]",
				value: events
			} };
			api.addTimelineEvent({
				layerId: MUTATIONS_LAYER_ID,
				event: eventData
			});
		}, {
			detached: true,
			flush: "sync"
		});
		const hotUpdate = store._hotUpdate;
		store._hotUpdate = require_vue.markRaw((newStore) => {
			hotUpdate(newStore);
			api.addTimelineEvent({
				layerId: MUTATIONS_LAYER_ID,
				event: {
					time: now$2(),
					title: "🔥 " + store.$id,
					subtitle: "HMR update",
					data: {
						store: formatDisplay(store.$id),
						info: formatDisplay(`HMR update`)
					}
				}
			});
			api.notifyComponentUpdate();
			api.sendInspectorTree(INSPECTOR_ID);
			api.sendInspectorState(INSPECTOR_ID);
		});
		const { $dispose } = store;
		store.$dispose = () => {
			$dispose();
			api.notifyComponentUpdate();
			api.sendInspectorTree(INSPECTOR_ID);
			api.sendInspectorState(INSPECTOR_ID);
			api.getSettings().logStoreChanges && toastMessage(`Disposed "${store.$id}" store 🗑`);
		};
		api.notifyComponentUpdate();
		api.sendInspectorTree(INSPECTOR_ID);
		api.sendInspectorState(INSPECTOR_ID);
		api.getSettings().logStoreChanges && toastMessage(`"${store.$id}" store installed 🆕`);
	});
}
var runningActionId = 0;
var activeAction;
function patchActionForGrouping(store, actionNames, wrapWithProxy) {
	const actions = actionNames.reduce((storeActions, actionName) => {
		storeActions[actionName] = require_vue.toRaw(store)[actionName];
		return storeActions;
	}, {});
	for (const actionName in actions) store[actionName] = function() {
		const _actionId = runningActionId;
		const trackedStore = wrapWithProxy ? new Proxy(store, {
			get(...args) {
				activeAction = _actionId;
				return Reflect.get(...args);
			},
			set(...args) {
				activeAction = _actionId;
				return Reflect.set(...args);
			}
		}) : store;
		activeAction = _actionId;
		const retValue = actions[actionName].apply(trackedStore, arguments);
		activeAction = void 0;
		return retValue;
	};
}
function devtoolsPlugin({ app, store, options }) {
	if (store.$id.startsWith("__hot:")) return;
	store._isOptionsAPI = !!options.state;
	if (!store._p._testing) {
		patchActionForGrouping(store, Object.keys(options.actions), store._isOptionsAPI);
		const originalHotUpdate = store._hotUpdate;
		require_vue.toRaw(store)._hotUpdate = function(newStore) {
			originalHotUpdate.apply(this, arguments);
			patchActionForGrouping(store, Object.keys(newStore._hmrPayload.actions), !!store._isOptionsAPI);
		};
	}
	addStoreToDevtools(app, store);
}
function createPinia() {
	const scope = require_vue.effectScope(true);
	const state = scope.run(() => require_vue.ref({}));
	let _p = [];
	let toBeInstalled = [];
	const pinia = require_vue.markRaw({
		install(app) {
			setActivePinia(pinia);
			pinia._a = app;
			app.provide(piniaSymbol, pinia);
			app.config.globalProperties.$pinia = pinia;
			/* istanbul ignore else */
			if ((require_jszip.process$1.env.NODE_ENV !== "production" || false) && !(require_jszip.process$1.env.NODE_ENV === "test") && IS_CLIENT) registerPiniaDevtools(app, pinia);
			toBeInstalled.forEach((plugin) => _p.push(plugin));
			toBeInstalled = [];
		},
		use(plugin) {
			if (!this._a && true) toBeInstalled.push(plugin);
			else _p.push(plugin);
			return this;
		},
		_p,
		_a: null,
		_e: scope,
		_s: /* @__PURE__ */ new Map(),
		state
	});
	if ((require_jszip.process$1.env.NODE_ENV !== "production" || false) && !(require_jszip.process$1.env.NODE_ENV === "test") && IS_CLIENT && typeof Proxy !== "undefined") pinia.use(devtoolsPlugin);
	return pinia;
}
function patchObject(newState, oldState) {
	for (const key in oldState) {
		const subPatch = oldState[key];
		if (!(key in newState)) continue;
		const targetValue = newState[key];
		if (isPlainObject(targetValue) && isPlainObject(subPatch) && !require_vue.isRef(subPatch) && !require_vue.isReactive(subPatch)) newState[key] = patchObject(targetValue, subPatch);
		else newState[key] = subPatch;
	}
	return newState;
}
var noop = () => {};
function addSubscription(subscriptions, callback, detached, onCleanup = noop) {
	subscriptions.push(callback);
	const removeSubscription = () => {
		const idx = subscriptions.indexOf(callback);
		if (idx > -1) {
			subscriptions.splice(idx, 1);
			onCleanup();
		}
	};
	if (!detached && require_vue.getCurrentScope()) require_vue.onScopeDispose(removeSubscription);
	return removeSubscription;
}
function triggerSubscriptions(subscriptions, ...args) {
	subscriptions.slice().forEach((callback) => {
		callback(...args);
	});
}
var fallbackRunWithContext = (fn) => fn();
var ACTION_MARKER = Symbol();
var ACTION_NAME = Symbol();
function mergeReactiveObjects(target, patchToApply) {
	if (target instanceof Map && patchToApply instanceof Map) patchToApply.forEach((value, key) => target.set(key, value));
	else if (target instanceof Set && patchToApply instanceof Set) patchToApply.forEach(target.add, target);
	for (const key in patchToApply) {
		if (!patchToApply.hasOwnProperty(key)) continue;
		const subPatch = patchToApply[key];
		const targetValue = target[key];
		if (isPlainObject(targetValue) && isPlainObject(subPatch) && target.hasOwnProperty(key) && !require_vue.isRef(subPatch) && !require_vue.isReactive(subPatch)) target[key] = mergeReactiveObjects(targetValue, subPatch);
		else target[key] = subPatch;
	}
	return target;
}
var skipHydrateSymbol = require_jszip.process$1.env.NODE_ENV !== "production" ? Symbol("pinia:skipHydration") : Symbol();
function shouldHydrate(obj) {
	return !isPlainObject(obj) || !obj.hasOwnProperty(skipHydrateSymbol);
}
var { assign } = Object;
function isComputed(o) {
	return !!(require_vue.isRef(o) && o.effect);
}
function createOptionsStore(id, options, pinia, hot) {
	const { state, actions, getters } = options;
	const initialState = pinia.state.value[id];
	let store;
	function setup() {
		if (!initialState && (!(require_jszip.process$1.env.NODE_ENV !== "production") || !hot)) pinia.state.value[id] = state ? state() : {};
		const localState = require_jszip.process$1.env.NODE_ENV !== "production" && hot ? require_vue.toRefs(require_vue.ref(state ? state() : {}).value) : require_vue.toRefs(pinia.state.value[id]);
		return assign(localState, actions, Object.keys(getters || {}).reduce((computedGetters, name) => {
			if (require_jszip.process$1.env.NODE_ENV !== "production" && name in localState) console.warn(`[🍍]: A getter cannot have the same name as another state property. Rename one of them. Found with "${name}" in store "${id}".`);
			computedGetters[name] = require_vue.markRaw(require_vue.computed(() => {
				setActivePinia(pinia);
				const store$1 = pinia._s.get(id);
				return getters[name].call(store$1, store$1);
			}));
			return computedGetters;
		}, {}));
	}
	store = createSetupStore(id, setup, options, pinia, hot, true);
	return store;
}
function createSetupStore($id, setup, options = {}, pinia, hot, isOptionsStore) {
	let scope;
	const optionsForPlugin = assign({ actions: {} }, options);
	/* istanbul ignore if */
	if (require_jszip.process$1.env.NODE_ENV !== "production" && !pinia._e.active) throw new Error("Pinia destroyed");
	const $subscribeOptions = { deep: true };
	/* istanbul ignore else */
	if (require_jszip.process$1.env.NODE_ENV !== "production" && true) $subscribeOptions.onTrigger = (event) => {
		/* istanbul ignore else */
		if (isListening) debuggerEvents = event;
		else if (isListening == false && !store._hotUpdating)
 /* istanbul ignore else */
		if (Array.isArray(debuggerEvents)) debuggerEvents.push(event);
		else console.error("🍍 debuggerEvents should be an array. This is most likely an internal Pinia bug.");
	};
	let isListening;
	let isSyncListening;
	let subscriptions = [];
	let actionSubscriptions = [];
	let debuggerEvents;
	const initialState = pinia.state.value[$id];
	if (!isOptionsStore && !initialState && (!(require_jszip.process$1.env.NODE_ENV !== "production") || !hot)) pinia.state.value[$id] = {};
	const hotState = require_vue.ref({});
	let activeListener;
	function $patch(partialStateOrMutator) {
		let subscriptionMutation;
		isListening = isSyncListening = false;
		/* istanbul ignore else */
		if (require_jszip.process$1.env.NODE_ENV !== "production") debuggerEvents = [];
		if (typeof partialStateOrMutator === "function") {
			partialStateOrMutator(pinia.state.value[$id]);
			subscriptionMutation = {
				type: MutationType.patchFunction,
				storeId: $id,
				events: debuggerEvents
			};
		} else {
			mergeReactiveObjects(pinia.state.value[$id], partialStateOrMutator);
			subscriptionMutation = {
				type: MutationType.patchObject,
				payload: partialStateOrMutator,
				storeId: $id,
				events: debuggerEvents
			};
		}
		const myListenerId = activeListener = Symbol();
		require_vue.nextTick().then(() => {
			if (activeListener === myListenerId) isListening = true;
		});
		isSyncListening = true;
		triggerSubscriptions(subscriptions, subscriptionMutation, pinia.state.value[$id]);
	}
	const $reset = isOptionsStore ? function $reset$1() {
		const { state } = options;
		const newState = state ? state() : {};
		this.$patch(($state) => {
			assign($state, newState);
		});
	} : require_jszip.process$1.env.NODE_ENV !== "production" ? () => {
		throw new Error(`🍍: Store "${$id}" is built using the setup syntax and does not implement $reset().`);
	} : noop;
	function $dispose() {
		scope.stop();
		subscriptions = [];
		actionSubscriptions = [];
		pinia._s.delete($id);
	}
	const action = (fn, name = "") => {
		if (ACTION_MARKER in fn) {
			fn[ACTION_NAME] = name;
			return fn;
		}
		const wrappedAction = function() {
			setActivePinia(pinia);
			const args = Array.from(arguments);
			const afterCallbackList = [];
			const onErrorCallbackList = [];
			function after(callback) {
				afterCallbackList.push(callback);
			}
			function onError(callback) {
				onErrorCallbackList.push(callback);
			}
			triggerSubscriptions(actionSubscriptions, {
				args,
				name: wrappedAction[ACTION_NAME],
				store,
				after,
				onError
			});
			let ret;
			try {
				ret = fn.apply(this && this.$id === $id ? this : store, args);
			} catch (error) {
				triggerSubscriptions(onErrorCallbackList, error);
				throw error;
			}
			if (ret instanceof Promise) return ret.then((value) => {
				triggerSubscriptions(afterCallbackList, value);
				return value;
			}).catch((error) => {
				triggerSubscriptions(onErrorCallbackList, error);
				return Promise.reject(error);
			});
			triggerSubscriptions(afterCallbackList, ret);
			return ret;
		};
		wrappedAction[ACTION_MARKER] = true;
		wrappedAction[ACTION_NAME] = name;
		return wrappedAction;
	};
	const _hmrPayload = /* @__PURE__ */ require_vue.markRaw({
		actions: {},
		getters: {},
		state: [],
		hotState
	});
	const partialStore = {
		_p: pinia,
		$id,
		$onAction: addSubscription.bind(null, actionSubscriptions),
		$patch,
		$reset,
		$subscribe(callback, options$1 = {}) {
			const removeSubscription = addSubscription(subscriptions, callback, options$1.detached, () => stopWatcher());
			const stopWatcher = scope.run(() => require_vue.watch(() => pinia.state.value[$id], (state) => {
				if (options$1.flush === "sync" ? isSyncListening : isListening) callback({
					storeId: $id,
					type: MutationType.direct,
					events: debuggerEvents
				}, state);
			}, assign({}, $subscribeOptions, options$1)));
			return removeSubscription;
		},
		$dispose
	};
	const store = require_vue.reactive(require_jszip.process$1.env.NODE_ENV !== "production" || (require_jszip.process$1.env.NODE_ENV !== "production" || false) && !(require_jszip.process$1.env.NODE_ENV === "test") && IS_CLIENT ? assign({
		_hmrPayload,
		_customProperties: require_vue.markRaw(/* @__PURE__ */ new Set())
	}, partialStore) : partialStore);
	pinia._s.set($id, store);
	const setupStore = (pinia._a && pinia._a.runWithContext || fallbackRunWithContext)(() => pinia._e.run(() => (scope = require_vue.effectScope()).run(() => setup({ action }))));
	for (const key in setupStore) {
		const prop = setupStore[key];
		if (require_vue.isRef(prop) && !isComputed(prop) || require_vue.isReactive(prop)) {
			if (require_jszip.process$1.env.NODE_ENV !== "production" && hot) set(hotState.value, key, require_vue.toRef(setupStore, key));
			else if (!isOptionsStore) {
				if (initialState && shouldHydrate(prop)) if (require_vue.isRef(prop)) prop.value = initialState[key];
				else mergeReactiveObjects(prop, initialState[key]);
				pinia.state.value[$id][key] = prop;
			}
			/* istanbul ignore else */
			if (require_jszip.process$1.env.NODE_ENV !== "production") _hmrPayload.state.push(key);
		} else if (typeof prop === "function") {
			setupStore[key] = require_jszip.process$1.env.NODE_ENV !== "production" && hot ? prop : action(prop, key);
			/* istanbul ignore else */
			if (require_jszip.process$1.env.NODE_ENV !== "production") _hmrPayload.actions[key] = prop;
			optionsForPlugin.actions[key] = prop;
		} else if (require_jszip.process$1.env.NODE_ENV !== "production") {
			if (isComputed(prop)) {
				_hmrPayload.getters[key] = isOptionsStore ? options.getters[key] : prop;
				if (IS_CLIENT) (setupStore._getters || (setupStore._getters = require_vue.markRaw([]))).push(key);
			}
		}
	}
	assign(store, setupStore);
	assign(require_vue.toRaw(store), setupStore);
	Object.defineProperty(store, "$state", {
		get: () => require_jszip.process$1.env.NODE_ENV !== "production" && hot ? hotState.value : pinia.state.value[$id],
		set: (state) => {
			/* istanbul ignore if */
			if (require_jszip.process$1.env.NODE_ENV !== "production" && hot) throw new Error("cannot set hotState");
			$patch(($state) => {
				assign($state, state);
			});
		}
	});
	/* istanbul ignore else */
	if (require_jszip.process$1.env.NODE_ENV !== "production") store._hotUpdate = require_vue.markRaw((newStore) => {
		store._hotUpdating = true;
		newStore._hmrPayload.state.forEach((stateKey) => {
			if (stateKey in store.$state) {
				const newStateTarget = newStore.$state[stateKey];
				const oldStateSource = store.$state[stateKey];
				if (typeof newStateTarget === "object" && isPlainObject(newStateTarget) && isPlainObject(oldStateSource)) patchObject(newStateTarget, oldStateSource);
				else newStore.$state[stateKey] = oldStateSource;
			}
			set(store, stateKey, require_vue.toRef(newStore.$state, stateKey));
		});
		Object.keys(store.$state).forEach((stateKey) => {
			if (!(stateKey in newStore.$state)) del(store, stateKey);
		});
		isListening = false;
		isSyncListening = false;
		pinia.state.value[$id] = require_vue.toRef(newStore._hmrPayload, "hotState");
		isSyncListening = true;
		require_vue.nextTick().then(() => {
			isListening = true;
		});
		for (const actionName in newStore._hmrPayload.actions) {
			const actionFn = newStore[actionName];
			set(store, actionName, action(actionFn, actionName));
		}
		for (const getterName in newStore._hmrPayload.getters) {
			const getter = newStore._hmrPayload.getters[getterName];
			set(store, getterName, isOptionsStore ? require_vue.computed(() => {
				setActivePinia(pinia);
				return getter.call(store, store);
			}) : getter);
		}
		Object.keys(store._hmrPayload.getters).forEach((key) => {
			if (!(key in newStore._hmrPayload.getters)) del(store, key);
		});
		Object.keys(store._hmrPayload.actions).forEach((key) => {
			if (!(key in newStore._hmrPayload.actions)) del(store, key);
		});
		store._hmrPayload = newStore._hmrPayload;
		store._getters = newStore._getters;
		store._hotUpdating = false;
	});
	if ((require_jszip.process$1.env.NODE_ENV !== "production" || false) && !(require_jszip.process$1.env.NODE_ENV === "test") && IS_CLIENT) {
		const nonEnumerable = {
			writable: true,
			configurable: true,
			enumerable: false
		};
		[
			"_p",
			"_hmrPayload",
			"_getters",
			"_customProperties"
		].forEach((p) => {
			Object.defineProperty(store, p, assign({ value: store[p] }, nonEnumerable));
		});
	}
	pinia._p.forEach((extender) => {
		/* istanbul ignore else */
		if ((require_jszip.process$1.env.NODE_ENV !== "production" || false) && !(require_jszip.process$1.env.NODE_ENV === "test") && IS_CLIENT) {
			const extensions = scope.run(() => extender({
				store,
				app: pinia._a,
				pinia,
				options: optionsForPlugin
			}));
			Object.keys(extensions || {}).forEach((key) => store._customProperties.add(key));
			assign(store, extensions);
		} else assign(store, scope.run(() => extender({
			store,
			app: pinia._a,
			pinia,
			options: optionsForPlugin
		})));
	});
	if (require_jszip.process$1.env.NODE_ENV !== "production" && store.$state && typeof store.$state === "object" && typeof store.$state.constructor === "function" && !store.$state.constructor.toString().includes("[native code]")) console.warn(`[🍍]: The "state" must be a plain object. It cannot be
	state: () => new MyClass()
Found in store "${store.$id}".`);
	if (initialState && isOptionsStore && options.hydrate) options.hydrate(store.$state, initialState);
	isListening = true;
	isSyncListening = true;
	return store;
}
function defineStore(idOrOptions, setup, setupOptions) {
	let id;
	let options;
	const isSetupStore = typeof setup === "function";
	if (typeof idOrOptions === "string") {
		id = idOrOptions;
		options = isSetupStore ? setupOptions : setup;
	} else {
		options = idOrOptions;
		id = idOrOptions.id;
		if (require_jszip.process$1.env.NODE_ENV !== "production" && typeof id !== "string") throw new Error(`[🍍]: "defineStore()" must be passed a store id as its first argument.`);
	}
	function useStore(pinia, hot) {
		const hasContext = require_vue.hasInjectionContext();
		pinia = (require_jszip.process$1.env.NODE_ENV === "test" && activePinia && activePinia._testing ? null : pinia) || (hasContext ? require_vue.inject(piniaSymbol, null) : null);
		if (pinia) setActivePinia(pinia);
		if (require_jszip.process$1.env.NODE_ENV !== "production" && !activePinia) throw new Error("[🍍]: \"getActivePinia()\" was called but there was no active Pinia. Are you trying to use a store before calling \"app.use(pinia)\"?\nSee https://pinia.vuejs.org/core-concepts/outside-component-usage.html for help.\nThis will fail in production.");
		pinia = activePinia;
		if (!pinia._s.has(id)) {
			if (isSetupStore) createSetupStore(id, setup, options, pinia);
			else createOptionsStore(id, options, pinia);
			/* istanbul ignore else */
			if (require_jszip.process$1.env.NODE_ENV !== "production") useStore._pinia = pinia;
		}
		const store = pinia._s.get(id);
		if (require_jszip.process$1.env.NODE_ENV !== "production" && hot) {
			const hotId = "__hot:" + id;
			const newStore = isSetupStore ? createSetupStore(hotId, setup, options, pinia, true) : createOptionsStore(hotId, assign({}, options), pinia, true);
			hot._hotUpdate(newStore);
			delete pinia.state.value[hotId];
			pinia._s.delete(hotId);
		}
		if (require_jszip.process$1.env.NODE_ENV !== "production" && IS_CLIENT) {
			const currentInstance = require_vue.getCurrentInstance();
			if (currentInstance && currentInstance.proxy && !hot) {
				const vm = currentInstance.proxy;
				const cache = "_pStores" in vm ? vm._pStores : vm._pStores = {};
				cache[id] = store;
			}
		}
		return store;
	}
	useStore.$id = id;
	return useStore;
}
function storeToRefs(store) {
	{
		const rawStore = require_vue.toRaw(store);
		const refs = {};
		for (const key in rawStore) {
			const value = rawStore[key];
			if (value.effect) refs[key] = require_vue.computed({
				get: () => store[key],
				set(value$1) {
					store[key] = value$1;
				}
			});
			else if (require_vue.isRef(value) || require_vue.isReactive(value)) refs[key] = require_vue.toRef(store, key);
		}
		return refs;
	}
}
const extractBrowserFile = (input) => {
	if (!input) return null;
	if (typeof File === "function" && input instanceof File) return input;
	if (typeof Blob === "function" && input instanceof Blob) {
		if (typeof File === "function") {
			const name = input.name || "document";
			return new File([input], name, { type: input.type });
		}
		return input;
	}
	if (input.originFileObj) return extractBrowserFile(input.originFileObj);
	if (input.file) return extractBrowserFile(input.file);
	if (input.raw) return extractBrowserFile(input.raw);
	return null;
};
var inferTypeFromName = (name = "") => {
	const lower = String(name).toLowerCase();
	if (lower.endsWith(".docx")) return require_DocxZipper.DOCX;
	if (lower.endsWith(".pdf")) return require_DocxZipper.PDF;
	if (lower.endsWith(".html") || lower.endsWith(".htm")) return require_DocxZipper.HTML;
	if (lower.endsWith(".md") || lower.endsWith(".markdown")) return "text/markdown";
	return "";
};
const normalizeDocumentEntry = (entry) => {
	const maybeFile = extractBrowserFile(entry);
	if (maybeFile) {
		const name = maybeFile.name || entry && entry.name || "document";
		return {
			type: maybeFile.type || inferTypeFromName(name) || "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
			data: maybeFile,
			name
		};
	}
	if (entry && typeof entry === "object" && "data" in entry) {
		const file = extractBrowserFile(entry.data);
		if (file) {
			const type = entry.type || file.type || inferTypeFromName(file.name) || "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
			return {
				...entry,
				type,
				data: file,
				name: entry.name || file.name || "document"
			};
		}
	}
	return entry;
};
function useFieldValueWatcher(field, originalValue) {
	const fieldId = field.itemid;
	const rawField = field;
	const value = originalValue !== null && typeof originalValue === "object" ? require_vue.reactive({ ...originalValue }) : require_vue.ref(originalValue);
	const change = require_vue.ref(null);
	const handleChange = (newValue, oldValue) => {
		change.value = {
			fieldId: fieldId.value,
			changeTime: Date.now(),
			oldValue,
			newValue,
			originalField: rawField
		};
	};
	require_vue.watch(value, handleChange);
	return { value };
}
function useField(field) {
	const id = require_vue.ref(field.itemid);
	const icon = require_vue.ref(field.itemicon);
	const iconPack = require_vue.ref(field.itemiconpack);
	const label = require_vue.ref(field.itemdisplaylabel);
	const originalValue = field.itemlinkvalue;
	const placeholder = field.itemplaceholdertext;
	const { value } = useFieldValueWatcher(field, originalValue, require_vue.ref([]));
	const fieldType = require_vue.ref(field.itemtype);
	const fieldSubType = require_vue.ref(field.itemfieldtype);
	const originalJSON = field;
	const fieldStyle = require_vue.reactive({
		fontFamily: field.fontfamily || "Arial",
		fontSize: field.font_size || "12pt",
		originalFontSize: field.original_font_size || "12pt"
	});
	const logicRules = require_vue.ref(field.logicrules);
	const hidden = require_vue.ref(false);
	const additionalOptions = require_vue.reactive({});
	const fieldHandlers = {
		SELECT: useSelectField,
		IMAGEINPUT: useImageField,
		CHECKBOXINPUT: useCheckboxField
	};
	if (fieldType.value in fieldHandlers) Object.assign(additionalOptions, fieldHandlers[fieldType.value](field));
	return {
		id,
		icon,
		iconPack,
		label,
		placeholder,
		fieldType,
		fieldSubType,
		value,
		format: require_vue.ref(field.itemformat),
		logicRules,
		hidden,
		originalJSON,
		fieldStyle,
		valueGetter: field.valueGetter,
		...additionalOptions
	};
}
function useImageField(field) {
	return {
		fontfamily: require_vue.ref(field.fontfamily),
		iteminputtype: require_vue.ref(field.iteminputtype)
	};
}
function useSelectField(field) {
	return { options: require_vue.ref(field.itemoptions) };
}
function useCheckboxField(field) {
	const options = require_vue.ref(field.itemoptions);
	if (options.value) options.value = options.value.map((option) => {
		return {
			label: option.itemdisplaylabel,
			value: option.itemlinkvalue,
			checked: option.ischecked,
			id: option.itemid,
			annotationId: option.annotationId
		};
	});
	return { options };
}
var channels = /* @__PURE__ */ new Map();
/* c8 ignore start */
var LocalStoragePolyfill = class {
	constructor(room) {
		this.room = room;
		this.onmessage = null;
		this._onChange = (e) => e.key === room && this.onmessage !== null && this.onmessage({ data: require_src.fromBase64(e.newValue || "") });
		require_src.onChange(this._onChange);
	}
	postMessage(buf) {
		require_src.varStorage.setItem(this.room, require_src.toBase64(require_src.createUint8ArrayFromArrayBuffer(buf)));
	}
	close() {
		require_src.offChange(this._onChange);
	}
};
/* c8 ignore stop */
/* c8 ignore next */
var BC = typeof BroadcastChannel === "undefined" ? LocalStoragePolyfill : BroadcastChannel;
var getChannel = (room) => require_src.setIfUndefined(channels, room, () => {
	const subs = require_src.create();
	const bc = new BC(room);
	/* c8 ignore next */
	bc.onmessage = (e) => subs.forEach((sub) => sub(e.data, "broadcastchannel"));
	return {
		bc,
		subs
	};
});
const subscribe = (room, f) => {
	getChannel(room).subs.add(f);
	return f;
};
const unsubscribe = (room, f) => {
	const channel = getChannel(room);
	const unsubscribed = channel.subs.delete(f);
	if (unsubscribed && channel.subs.size === 0) {
		channel.bc.close();
		channels.delete(room);
	}
	return unsubscribed;
};
const publish = (room, data, origin = null) => {
	const c = getChannel(room);
	c.bc.postMessage(data);
	c.subs.forEach((sub) => sub(data, origin));
};
const messageYjsSyncStep1 = 0;
const messageYjsSyncStep2 = 1;
const messageYjsUpdate = 2;
const writeSyncStep1 = (encoder, doc) => {
	require_src.writeVarUint(encoder, 0);
	const sv = yjs.encodeStateVector(doc);
	require_src.writeVarUint8Array(encoder, sv);
};
const writeSyncStep2 = (encoder, doc, encodedStateVector) => {
	require_src.writeVarUint(encoder, 1);
	require_src.writeVarUint8Array(encoder, yjs.encodeStateAsUpdate(doc, encodedStateVector));
};
const readSyncStep1 = (decoder, encoder, doc) => writeSyncStep2(encoder, doc, require_src.readVarUint8Array(decoder));
const readSyncStep2 = (decoder, doc, transactionOrigin, errorHandler) => {
	try {
		yjs.applyUpdate(doc, require_src.readVarUint8Array(decoder), transactionOrigin);
	} catch (error) {
		if (errorHandler != null) errorHandler(error);
		console.error("Caught error while handling a Yjs update", error);
	}
};
const writeUpdate = (encoder, update) => {
	require_src.writeVarUint(encoder, 2);
	require_src.writeVarUint8Array(encoder, update);
};
const readUpdate = readSyncStep2;
const readSyncMessage = (decoder, encoder, doc, transactionOrigin, errorHandler) => {
	const messageType = require_src.readVarUint(decoder);
	switch (messageType) {
		case 0:
			readSyncStep1(decoder, encoder, doc);
			break;
		case 1:
			readSyncStep2(decoder, doc, transactionOrigin, errorHandler);
			break;
		case 2:
			readUpdate(decoder, doc, transactionOrigin, errorHandler);
			break;
		default: throw new Error("Unknown message type");
	}
	return messageType;
};
const messagePermissionDenied = 0;
const readAuthMessage = (decoder, y, permissionDeniedHandler$1) => {
	switch (require_src.readVarUint(decoder)) {
		case 0: permissionDeniedHandler$1(y, require_src.readVarString(decoder));
	}
};
const encodeQueryParams = (params) => require_src.map(params, (val, key) => `${encodeURIComponent(key)}=${encodeURIComponent(val)}`).join("&");
require_jszip.init_dist();
const messageSync = 0;
const messageQueryAwareness = 3;
const messageAwareness = 1;
const messageAuth = 2;
var messageHandlers = [];
messageHandlers[0] = (encoder, decoder, provider, emitSynced, _messageType) => {
	require_src.writeVarUint(encoder, 0);
	const syncMessageType = readSyncMessage(decoder, encoder, provider.doc, provider);
	if (emitSynced && syncMessageType === 1 && !provider.synced) provider.synced = true;
};
messageHandlers[3] = (encoder, _decoder, provider, _emitSynced, _messageType) => {
	require_src.writeVarUint(encoder, 1);
	require_src.writeVarUint8Array(encoder, require_src.encodeAwarenessUpdate(provider.awareness, Array.from(provider.awareness.getStates().keys())));
};
messageHandlers[1] = (_encoder, decoder, provider, _emitSynced, _messageType) => {
	require_src.applyAwarenessUpdate(provider.awareness, require_src.readVarUint8Array(decoder), provider);
};
messageHandlers[2] = (_encoder, decoder, provider, _emitSynced, _messageType) => {
	readAuthMessage(decoder, provider.doc, (_ydoc, reason) => permissionDeniedHandler(provider, reason));
};
var messageReconnectTimeout = 3e4;
var permissionDeniedHandler = (provider, reason) => console.warn(`Permission denied to access ${provider.url}.\n${reason}`);
var readMessage = (provider, buf, emitSynced) => {
	const decoder = require_src.createDecoder(buf);
	const encoder = require_src.createEncoder();
	const messageType = require_src.readVarUint(decoder);
	const messageHandler = provider.messageHandlers[messageType];
	if (messageHandler) messageHandler(encoder, decoder, provider, emitSynced, messageType);
	else console.error("Unable to compute message");
	return encoder;
};
var closeWebsocketConnection = (provider, ws, event) => {
	if (ws === provider.ws) {
		provider.emit("connection-close", [event, provider]);
		provider.ws = null;
		ws.close();
		provider.wsconnecting = false;
		if (provider.wsconnected) {
			provider.wsconnected = false;
			provider.synced = false;
			require_src.removeAwarenessStates(provider.awareness, Array.from(provider.awareness.getStates().keys()).filter((client) => client !== provider.doc.clientID), provider);
			provider.emit("status", [{ status: "disconnected" }]);
		} else provider.wsUnsuccessfulReconnects++;
		setTimeout(setupWS, require_src.min(require_src.pow(2, provider.wsUnsuccessfulReconnects) * 100, provider.maxBackoffTime), provider);
	}
};
var setupWS = (provider) => {
	if (provider.shouldConnect && provider.ws === null) {
		const websocket = new provider._WS(provider.url, provider.protocols);
		websocket.binaryType = "arraybuffer";
		provider.ws = websocket;
		provider.wsconnecting = true;
		provider.wsconnected = false;
		provider.synced = false;
		websocket.onmessage = (event) => {
			provider.wsLastMessageReceived = require_src.getUnixTime();
			const encoder = readMessage(provider, new Uint8Array(event.data), true);
			if (require_src.length(encoder) > 1) websocket.send(require_src.toUint8Array(encoder));
		};
		websocket.onerror = (event) => {
			provider.emit("connection-error", [event, provider]);
		};
		websocket.onclose = (event) => {
			closeWebsocketConnection(provider, websocket, event);
		};
		websocket.onopen = () => {
			provider.wsLastMessageReceived = require_src.getUnixTime();
			provider.wsconnecting = false;
			provider.wsconnected = true;
			provider.wsUnsuccessfulReconnects = 0;
			provider.emit("status", [{ status: "connected" }]);
			const encoder = require_src.createEncoder();
			require_src.writeVarUint(encoder, 0);
			writeSyncStep1(encoder, provider.doc);
			websocket.send(require_src.toUint8Array(encoder));
			if (provider.awareness.getLocalState() !== null) {
				const encoderAwarenessState = require_src.createEncoder();
				require_src.writeVarUint(encoderAwarenessState, 1);
				require_src.writeVarUint8Array(encoderAwarenessState, require_src.encodeAwarenessUpdate(provider.awareness, [provider.doc.clientID]));
				websocket.send(require_src.toUint8Array(encoderAwarenessState));
			}
		};
		provider.emit("status", [{ status: "connecting" }]);
	}
};
var broadcastMessage = (provider, buf) => {
	const ws = provider.ws;
	if (provider.wsconnected && ws && ws.readyState === ws.OPEN) ws.send(buf);
	if (provider.bcconnected) publish(provider.bcChannel, buf, provider);
};
var WebsocketProvider = class extends require_src.ObservableV2 {
	constructor(serverUrl, roomname, doc, { connect = true, awareness = new require_src.Awareness(doc), params = {}, protocols = [], WebSocketPolyfill = WebSocket, resyncInterval = -1, maxBackoffTime = 2500, disableBc = false } = {}) {
		super();
		while (serverUrl[serverUrl.length - 1] === "/") serverUrl = serverUrl.slice(0, serverUrl.length - 1);
		this.serverUrl = serverUrl;
		this.bcChannel = serverUrl + "/" + roomname;
		this.maxBackoffTime = maxBackoffTime;
		this.params = params;
		this.protocols = protocols;
		this.roomname = roomname;
		this.doc = doc;
		this._WS = WebSocketPolyfill;
		this.awareness = awareness;
		this.wsconnected = false;
		this.wsconnecting = false;
		this.bcconnected = false;
		this.disableBc = disableBc;
		this.wsUnsuccessfulReconnects = 0;
		this.messageHandlers = messageHandlers.slice();
		this._synced = false;
		this.ws = null;
		this.wsLastMessageReceived = 0;
		this.shouldConnect = connect;
		this._resyncInterval = 0;
		if (resyncInterval > 0) this._resyncInterval = setInterval(() => {
			if (this.ws && this.ws.readyState === WebSocket.OPEN) {
				const encoder = require_src.createEncoder();
				require_src.writeVarUint(encoder, 0);
				writeSyncStep1(encoder, doc);
				this.ws.send(require_src.toUint8Array(encoder));
			}
		}, resyncInterval);
		this._bcSubscriber = (data, origin) => {
			if (origin !== this) {
				const encoder = readMessage(this, new Uint8Array(data), false);
				if (require_src.length(encoder) > 1) publish(this.bcChannel, require_src.toUint8Array(encoder), this);
			}
		};
		this._updateHandler = (update, origin) => {
			if (origin !== this) {
				const encoder = require_src.createEncoder();
				require_src.writeVarUint(encoder, 0);
				writeUpdate(encoder, update);
				broadcastMessage(this, require_src.toUint8Array(encoder));
			}
		};
		this.doc.on("update", this._updateHandler);
		this._awarenessUpdateHandler = ({ added, updated, removed }, _origin) => {
			const changedClients = added.concat(updated).concat(removed);
			const encoder = require_src.createEncoder();
			require_src.writeVarUint(encoder, 1);
			require_src.writeVarUint8Array(encoder, require_src.encodeAwarenessUpdate(awareness, changedClients));
			broadcastMessage(this, require_src.toUint8Array(encoder));
		};
		this._exitHandler = () => {
			require_src.removeAwarenessStates(this.awareness, [doc.clientID], "app closed");
		};
		if (require_src.isNode && typeof require_jszip.process$1 !== "undefined") require_jszip.process$1.on("exit", this._exitHandler);
		awareness.on("update", this._awarenessUpdateHandler);
		this._checkInterval = setInterval(() => {
			if (this.wsconnected && messageReconnectTimeout < require_src.getUnixTime() - this.wsLastMessageReceived) closeWebsocketConnection(this, this.ws, null);
		}, messageReconnectTimeout / 10);
		if (connect) this.connect();
	}
	get url() {
		const encodedParams = encodeQueryParams(this.params);
		return this.serverUrl + "/" + this.roomname + (encodedParams.length === 0 ? "" : "?" + encodedParams);
	}
	get synced() {
		return this._synced;
	}
	set synced(state) {
		if (this._synced !== state) {
			this._synced = state;
			this.emit("synced", [state]);
			this.emit("sync", [state]);
		}
	}
	destroy() {
		if (this._resyncInterval !== 0) clearInterval(this._resyncInterval);
		clearInterval(this._checkInterval);
		this.disconnect();
		if (require_src.isNode && typeof require_jszip.process$1 !== "undefined") require_jszip.process$1.off("exit", this._exitHandler);
		this.awareness.off("update", this._awarenessUpdateHandler);
		this.doc.off("update", this._updateHandler);
		super.destroy();
	}
	connectBc() {
		if (this.disableBc) return;
		if (!this.bcconnected) {
			subscribe(this.bcChannel, this._bcSubscriber);
			this.bcconnected = true;
		}
		const encoderSync = require_src.createEncoder();
		require_src.writeVarUint(encoderSync, 0);
		writeSyncStep1(encoderSync, this.doc);
		publish(this.bcChannel, require_src.toUint8Array(encoderSync), this);
		const encoderState = require_src.createEncoder();
		require_src.writeVarUint(encoderState, 0);
		writeSyncStep2(encoderState, this.doc);
		publish(this.bcChannel, require_src.toUint8Array(encoderState), this);
		const encoderAwarenessQuery = require_src.createEncoder();
		require_src.writeVarUint(encoderAwarenessQuery, 3);
		publish(this.bcChannel, require_src.toUint8Array(encoderAwarenessQuery), this);
		const encoderAwarenessState = require_src.createEncoder();
		require_src.writeVarUint(encoderAwarenessState, 1);
		require_src.writeVarUint8Array(encoderAwarenessState, require_src.encodeAwarenessUpdate(this.awareness, [this.doc.clientID]));
		publish(this.bcChannel, require_src.toUint8Array(encoderAwarenessState), this);
	}
	disconnectBc() {
		const encoder = require_src.createEncoder();
		require_src.writeVarUint(encoder, 1);
		require_src.writeVarUint8Array(encoder, require_src.encodeAwarenessUpdate(this.awareness, [this.doc.clientID], /* @__PURE__ */ new Map()));
		broadcastMessage(this, require_src.toUint8Array(encoder));
		if (this.bcconnected) {
			unsubscribe(this.bcChannel, this._bcSubscriber);
			this.bcconnected = false;
		}
	}
	disconnect() {
		this.shouldConnect = false;
		this.disconnectBc();
		if (this.ws !== null) closeWebsocketConnection(this, this.ws, null);
	}
	connect() {
		this.shouldConnect = true;
		if (!this.wsconnected && this.ws === null) {
			setupWS(this);
			this.connectBc();
		}
	}
};
function awarenessHandler(context, { changes = {}, states }) {
	const { added = [], removed = [] } = changes;
	const payload = {
		states: awarenessStatesToArray(context, states),
		added,
		removed,
		superdoc: context
	};
	context.emit("awareness-update", payload);
}
function createProvider({ config, user, documentId, socket, superdocInstance }) {
	console.warn("[superdoc] Internal provider creation is deprecated. Pass { ydoc, provider } to modules.collaboration instead.");
	if (!config.providerType) config.providerType = "superdoc";
	const providers = {
		hocuspocus: () => createHocuspocusProvider({
			config,
			user,
			documentId,
			socket,
			superdocInstance
		}),
		superdoc: () => createSuperDocProvider({
			config,
			user,
			documentId,
			socket,
			superdocInstance
		})
	};
	if (!providers) throw new Error(`Provider type ${config.providerType} is not supported.`);
	return providers[config.providerType]();
}
function createSuperDocProvider({ config, user, documentId, superdocInstance }) {
	const ydoc = new yjs.Doc({ gc: false });
	const options = { params: { ...config.params } };
	const provider = new WebsocketProvider(config.url, documentId, ydoc, options);
	provider.awareness.setLocalStateField("user", user);
	provider.awareness.on("update", (changes = {}) => {
		return awarenessHandler(superdocInstance, {
			changes,
			states: provider.awareness.getStates()
		});
	});
	return {
		provider,
		ydoc
	};
}
function createHocuspocusProvider({ config, user, documentId, socket, superdocInstance }) {
	const ydoc = new yjs.Doc({ gc: false });
	const provider = new __hocuspocus_provider.HocuspocusProvider({
		websocketProvider: socket,
		document: ydoc,
		name: documentId,
		token: config.token || "",
		preserveConnection: false,
		onAuthenticationFailed: () => onAuthenticationFailed(documentId),
		onConnect: () => onConnect(superdocInstance, documentId),
		onDisconnect: () => onDisconnect(superdocInstance, documentId),
		onDestroy: () => onDestroy(superdocInstance, documentId)
	});
	provider.setAwarenessField("user", user);
	provider.on("awarenessUpdate", (params) => {
		return awarenessHandler(superdocInstance, { states: params.states });
	});
	return {
		provider,
		ydoc
	};
}
var onAuthenticationFailed = (data, documentId) => {
	console.warn("🔒 [superdoc] Authentication failed", data, "document", documentId);
};
var onConnect = (superdocInstance, documentId) => {
	console.warn("🔌 [superdoc] Connected -- ", documentId);
};
var onDisconnect = (superdocInstance, documentId) => {
	console.warn("🔌 [superdoc] Disconnected", documentId);
};
var onDestroy = (superdocInstance, documentId) => {
	console.warn("🔌 [superdoc] Destroyed", documentId);
};
function setupAwarenessHandler(provider, superdocInstance, user) {
	const awareness = provider.awareness;
	if (!awareness) {
		console.warn("[superdoc] External provider missing awareness property");
		return;
	}
	if (user && awareness.setLocalStateField) awareness.setLocalStateField("user", user);
	awareness.on("change", (changes = {}) => {
		awarenessHandler(superdocInstance, {
			changes,
			states: awareness.getStates()
		});
	});
}
const addYComment = (yArray, ydoc, event, user) => {
	const { comment } = event;
	const yComment = new yjs.Map(Object.entries(comment));
	ydoc.transact(() => {
		yArray.push([yComment]);
	}, { user });
};
const updateYComment = (yArray, ydoc, event, user) => {
	const { comment } = event;
	const yComment = new yjs.Map(Object.entries(comment));
	const commentIndex = getCommentIndex(yArray, comment);
	if (commentIndex === -1) return;
	ydoc.transact(() => {
		yArray.delete(commentIndex, 1);
		yArray.insert(commentIndex, [yComment]);
	}, { user });
};
const deleteYComment = (yArray, ydoc, event, user) => {
	const { comment } = event;
	const commentIndex = getCommentIndex(yArray, comment);
	if (commentIndex === -1) return;
	ydoc.transact(() => {
		yArray.delete(commentIndex, 1);
	}, { user });
};
const getCommentIndex = (yArray, comment) => {
	return yArray.toJSON().findIndex((c) => c.commentId === comment.commentId);
};
const loadCommentsFromYdoc = (superdoc) => {
	if (!superdoc?.ydoc || !superdoc?.commentsStore) return false;
	const comments = superdoc.ydoc.getArray("comments").toJSON();
	const seenCommentIdByKey = /* @__PURE__ */ new Map();
	const filtered = [];
	comments.forEach((c) => {
		const key = c?.importedId ?? c?.commentId;
		if (!key) return;
		if (seenCommentIdByKey.has(key)) {
			const existingCommentId = seenCommentIdByKey.get(key);
			const currentCommentId = c?.commentId;
			if (existingCommentId && currentCommentId && existingCommentId !== currentCommentId) console.warn(`[SuperDoc] Duplicate collaboration comment key "${key}" detected with conflicting commentId values. Keeping first entry and dropping duplicate.`, {
				key,
				keptCommentId: existingCommentId,
				droppedCommentId: currentCommentId
			});
			return;
		}
		seenCommentIdByKey.set(key, c?.commentId);
		if (!c?.commentId) {
			filtered.push({
				...c,
				commentId: key
			});
			return;
		}
		filtered.push(c);
	});
	superdoc.commentsStore.commentsList = filtered.map((c) => useComment(c));
	if (superdoc.provider?.synced) superdoc.commentsStore.hasSyncedCollaborationComments = true;
	return true;
};
const initCollaborationComments = (superdoc) => {
	if (!superdoc.config.modules.comments || !superdoc.provider) return;
	if (superdoc._commentsCollabInitialized) {
		loadCommentsFromYdoc(superdoc);
		return;
	}
	superdoc._commentsCollabInitialized = true;
	const commentsArray = superdoc.ydoc.getArray("comments");
	const updateCommentsStore = () => loadCommentsFromYdoc(superdoc);
	const onSuperDocYdocSynced = () => {
		if (!updateCommentsStore()) setTimeout(updateCommentsStore, 0);
		if (superdoc.commentsStore) {
			const parent = superdoc.commentsStore.commentsParentElement;
			const ids = superdoc.commentsStore.editorCommentIds;
			superdoc.commentsStore.handleEditorLocationsUpdate(parent, ids);
			superdoc.commentsStore.hasSyncedCollaborationComments = true;
		}
		superdoc.provider.off("synced", onSuperDocYdocSynced);
	};
	superdoc.provider.on("synced", onSuperDocYdocSynced);
	if (!updateCommentsStore()) setTimeout(updateCommentsStore, 0);
	commentsArray.observe((event) => {
		if (!superdoc.commentsStore) return;
		const currentUser = superdoc.config.user;
		const { user = {} } = event?.transaction?.origin || {};
		if (currentUser.name === user.name && currentUser.email === user.email) return;
		updateCommentsStore();
	});
};
const initSuperdocYdoc = (superdoc) => {
	const { isInternal } = superdoc.config;
	const baseName = `${superdoc.config.superdocId}-superdoc`;
	if (!superdoc.config.superdocId) return;
	const documentId = isInternal ? baseName : `${baseName}-external`;
	const { provider: superdocProvider, ydoc: superdocYdoc } = createProvider({
		config: superdoc.config.modules.collaboration,
		user: superdoc.config.user,
		documentId,
		socket: superdoc.config.socket,
		superdocInstance: superdoc
	});
	return {
		ydoc: superdocYdoc,
		provider: superdocProvider
	};
};
const makeDocumentsCollaborative = (superdoc) => {
	const processedDocuments = [];
	superdoc.config.documents.forEach((doc) => {
		superdoc.config.user.color = superdoc.colors[0];
		const { provider, ydoc } = createProvider({
			config: superdoc.config.modules.collaboration,
			user: superdoc.config.user,
			documentId: doc.id,
			socket: superdoc.config.socket,
			superdocInstance: superdoc
		});
		doc.provider = provider;
		doc.socket = superdoc.config.socket;
		doc.ydoc = ydoc;
		doc.role = superdoc.config.role;
		processedDocuments.push(doc);
	});
	return processedDocuments;
};
const syncCommentsToClients = (superdoc, event) => {
	if (!superdoc.isCollaborative || !superdoc.config.modules.comments) return;
	const yArray = superdoc.ydoc.getArray("comments");
	const user = superdoc.config.user;
	switch (event.type) {
		case "add":
			addYComment(yArray, superdoc.ydoc, event, user);
			break;
		case "update":
			updateYComment(yArray, superdoc.ydoc, event, user);
			break;
		case "resolved":
			updateYComment(yArray, superdoc.ydoc, event, user);
			break;
		case "deleted":
			deleteYComment(yArray, superdoc.ydoc, event, user);
			break;
	}
};
function useSelection(params) {
	const documentId = require_vue.ref(params.documentId);
	const page = require_vue.ref(params.page);
	const selectionBounds = require_vue.reactive(params.selectionBounds || {});
	const source = require_vue.ref(params.source);
	const getContainerId = () => `${documentId.value}-page-${page.value}`;
	const getContainerLocation = (parentContainer) => {
		if (!parentContainer) return {
			top: 0,
			left: 0
		};
		const parentBounds = parentContainer.getBoundingClientRect();
		const container = document.getElementById(getContainerId());
		let containerBounds = {
			top: 0,
			left: 0
		};
		if (container) containerBounds = container.getBoundingClientRect();
		return {
			top: Number((containerBounds.top - parentBounds.top).toFixed(3)),
			left: Number((containerBounds.left - parentBounds.left).toFixed(3))
		};
	};
	const getValues = () => {
		return {
			documentId: documentId.value,
			page: page.value,
			selectionBounds: require_vue.toRaw(selectionBounds),
			source: source.value
		};
	};
	return {
		documentId,
		page,
		selectionBounds,
		source,
		getValues,
		getContainerId,
		getContainerLocation
	};
}
function useComment(params) {
	const uid = require_vue.ref(params.uid);
	const commentId = params.commentId || require_uuid.v4_default();
	const importedId = params.importedId;
	const parentCommentId = params.parentCommentId;
	const trackedChangeParentId = params.trackedChangeParentId;
	const fileId = params.fileId;
	const fileType = params.fileType;
	const createdAtVersionNumber = params.createdAtVersionNumber;
	const isInternal = require_vue.ref(params.isInternal !== void 0 ? params.isInternal : true);
	const mentions = require_vue.ref([]);
	const commentElement = require_vue.ref(null);
	const isFocused = require_vue.ref(params.isFocused || false);
	const creatorEmail = params.creatorEmail;
	const creatorName = params.creatorName;
	const creatorImage = params.creatorImage;
	const createdTime = params.createdTime || Date.now();
	const importedAuthor = require_vue.ref(params.importedAuthor || null);
	const docxCommentJSON = params.docxCommentJSON || null;
	const origin = params.origin;
	const threadingMethod = params.threadingMethod;
	const threadingStyleOverride = params.threadingStyleOverride;
	const threadingParentCommentId = params.threadingParentCommentId;
	const originalXmlStructure = params.originalXmlStructure;
	const commentText = require_vue.ref(params.commentText || "");
	const selection = params.selection ? useSelection(params.selection) : useSelection({
		documentId: fileId,
		page: 1,
		selectionBounds: {}
	});
	const floatingPosition = params.selection?.selectionBounds ? { ...params.selection.selectionBounds } : {
		top: 0,
		left: 0,
		right: 0,
		bottom: 0
	};
	const trackedChange = require_vue.ref(params.trackedChange);
	const trackedChangeType = require_vue.ref(params.trackedChangeType || null);
	const trackedChangeText = require_vue.ref(params.trackedChangeText || null);
	const deletedText = require_vue.ref(params.deletedText || null);
	const resolvedTime = require_vue.ref(params.resolvedTime || null);
	const resolvedByEmail = require_vue.ref(params.resolvedByEmail || null);
	const resolvedByName = require_vue.ref(params.resolvedByName || null);
	const resolveComment = ({ email, name, superdoc }) => {
		if (resolvedTime.value) return;
		resolvedTime.value = Date.now();
		resolvedByEmail.value = email;
		resolvedByName.value = name;
		if (trackedChange.value) {
			propagateUpdate(superdoc, {
				type: require_src.comments_module_events.RESOLVED,
				comment: getValues()
			});
			superdoc.activeEditor?.commands?.resolveComment({
				commentId,
				importedId
			});
			return;
		}
		propagateUpdate(superdoc, {
			type: require_src.comments_module_events.RESOLVED,
			comment: getValues()
		});
		superdoc.activeEditor?.commands?.resolveComment({
			commentId,
			importedId
		});
	};
	const setIsInternal = ({ isInternal: newIsInternal, superdoc }) => {
		const previousValue = isInternal.value;
		if (previousValue === newIsInternal) return;
		isInternal.value = newIsInternal;
		propagateUpdate(superdoc, {
			type: require_src.comments_module_events.UPDATE,
			changes: [{
				key: "isInternal",
				value: newIsInternal,
				previousValue
			}],
			comment: getValues()
		});
		const activeEditor = superdoc.activeEditor;
		if (!activeEditor) return;
		activeEditor.commands.setCommentInternal({
			commentId,
			importedId,
			isInternal: newIsInternal
		});
	};
	const setActive = (superdoc) => {
		const { activeEditor } = superdoc;
		activeEditor?.commands.setActiveComment({
			commentId,
			importedId
		});
	};
	const setText = ({ text, superdoc, suppressUpdate }) => {
		commentText.value = text;
		mentions.value = extractMentions(text);
		if (suppressUpdate) return;
		propagateUpdate(superdoc, {
			type: require_src.comments_module_events.UPDATE,
			changes: [{
				key: "text",
				value: text
			}],
			comment: getValues()
		});
	};
	const extractMentions = (htmlString) => {
		const mentionElements = [...new DOMParser().parseFromString(htmlString, "text/html").querySelectorAll("span[data-type=\"mention\"]")];
		const uniqueMentions = [];
		mentionElements.forEach((span) => {
			if (!uniqueMentions.some((m) => {
				const hasEmail = m.email === span.getAttribute("email");
				const hasName = m.name === span.getAttribute("name");
				return hasEmail && hasName;
			})) uniqueMentions.push({
				name: span.getAttribute("name"),
				email: span.getAttribute("email")
			});
		});
		return uniqueMentions;
	};
	const updatePosition = (coords, parentElement) => {
		selection.source = "super-editor";
		const parentTop = parentElement?.getBoundingClientRect()?.top;
		selection.selectionBounds = {
			top: coords.top - parentTop,
			left: coords.left,
			right: coords.right,
			bottom: coords.bottom - parentTop
		};
	};
	const getCommentUser = () => {
		return importedAuthor.value ? {
			name: importedAuthor.value.name || "(Imported)",
			email: importedAuthor.value.email
		} : {
			name: creatorName,
			email: creatorEmail,
			image: creatorImage
		};
	};
	const propagateUpdate = (superdoc, event) => {
		superdoc.emit("comments-update", event);
		syncCommentsToClients(superdoc, event);
	};
	const getValues = () => {
		return {
			uid: uid.value,
			commentId,
			importedId,
			parentCommentId,
			trackedChangeParentId,
			fileId,
			fileType,
			mentions: mentions.value.map((u) => {
				return {
					...u,
					name: u.name ? u.name : u.email
				};
			}),
			createdAtVersionNumber,
			creatorEmail,
			creatorName,
			creatorImage,
			createdTime,
			importedAuthor: importedAuthor.value,
			docxCommentJSON,
			isInternal: isInternal.value,
			commentText: commentText.value,
			selection: selection ? selection.getValues() : null,
			trackedChange: trackedChange.value,
			trackedChangeText: trackedChangeText.value,
			trackedChangeType: trackedChangeType.value,
			deletedText: deletedText.value,
			resolvedTime: resolvedTime.value,
			resolvedByEmail: resolvedByEmail.value,
			resolvedByName: resolvedByName.value,
			origin,
			threadingMethod,
			threadingStyleOverride,
			threadingParentCommentId,
			originalXmlStructure
		};
	};
	return require_vue.reactive({
		uid,
		commentId,
		importedId,
		parentCommentId,
		trackedChangeParentId,
		fileId,
		fileType,
		mentions,
		commentElement,
		isFocused,
		creatorEmail,
		creatorName,
		creatorImage,
		createdTime,
		isInternal,
		commentText,
		selection,
		floatingPosition,
		trackedChange,
		deletedText,
		trackedChangeType,
		trackedChangeText,
		resolvedTime,
		resolvedByEmail,
		resolvedByName,
		importedAuthor,
		docxCommentJSON,
		origin,
		threadingMethod,
		threadingStyleOverride,
		threadingParentCommentId,
		originalXmlStructure,
		setText,
		getValues,
		resolveComment,
		setIsInternal,
		setActive,
		updatePosition,
		getCommentUser
	});
}
function useDocument(params, superdocConfig) {
	const id = params.id;
	const type = initDocumentType(params);
	const data = params.data;
	const config = superdocConfig;
	const state = params.state;
	const role = params.role;
	const html = params.html;
	const markdown = params.markdown;
	const container = require_vue.ref(null);
	const pageContainers = require_vue.ref([]);
	const isReady = require_vue.ref(false);
	const rulers = require_vue.ref(superdocConfig.rulers);
	const ydoc = require_vue.shallowRef(params.ydoc);
	const provider = require_vue.shallowRef(params.provider);
	const socket = require_vue.shallowRef(params.socket);
	const isNewFile = require_vue.ref(params.isNewFile);
	const editorRef = require_vue.shallowRef(null);
	const setEditor = (ref$1) => editorRef.value = ref$1;
	const getEditor = () => editorRef.value;
	const presentationEditorRef = require_vue.shallowRef(null);
	const setPresentationEditor = (ref$1) => presentationEditorRef.value = ref$1;
	const getPresentationEditor = () => presentationEditorRef.value;
	function initDocumentType({ type: type$1, data: data$1 }) {
		if (data$1?.type) return data$1.type;
		if (type$1) return require_DocxZipper.documentTypes[type$1] || type$1;
		throw new Error("Document type not specified");
	}
	const removeComments = () => {
		conversationsBackup.value = conversations.value;
		conversations.value = [];
	};
	const restoreComments = () => {
		conversations.value = conversationsBackup.value;
		console.debug("[superdoc] Restored comments:", conversations.value);
	};
	const rawFields = require_vue.ref(params.fields || []);
	const fields = require_vue.ref(params.fields?.map((f) => useField(f)) || []);
	const annotations = require_vue.ref(params.annotations || []);
	const conversations = require_vue.ref(initConversations());
	const conversationsBackup = require_vue.ref(conversations.value);
	const commentThreadingProfile = require_vue.ref(params.commentThreadingProfile || null);
	function initConversations() {
		if (!config.modules.comments) return [];
		return params.conversations?.map((c) => useComment(c)) || [];
	}
	const core = require_vue.ref(null);
	const removeConversation = (conversationId) => {
		const index = conversations.value.findIndex((c) => c.conversationId === conversationId);
		if (index > -1) conversations.value.splice(index, 1);
	};
	return {
		id,
		data,
		html,
		markdown,
		type,
		config,
		state,
		role,
		core,
		ydoc,
		provider,
		socket,
		isNewFile,
		container,
		pageContainers,
		isReady,
		rulers,
		rawFields,
		fields,
		annotations,
		conversations,
		commentThreadingProfile,
		setEditor,
		getEditor,
		setPresentationEditor,
		getPresentationEditor,
		removeComments,
		restoreComments,
		removeConversation
	};
}
const useSuperdocStore = defineStore("superdoc", () => {
	const currentConfig = require_vue.ref(null);
	let exceptionHandler = null;
	const commentsStore = useCommentsStore();
	const documents = require_vue.ref([]);
	const documentBounds = require_vue.ref([]);
	const pages = require_vue.reactive({});
	const documentUsers = require_vue.ref([]);
	const activeZoom = require_vue.ref(100);
	const isReady = require_vue.ref(false);
	const isInternal = require_vue.ref(false);
	const users = require_vue.ref([]);
	const user = require_vue.reactive({
		name: null,
		email: null
	});
	const modules = require_vue.reactive({});
	const activeSelection = require_vue.ref(null);
	const selectionPosition = require_vue.ref({
		left: 0,
		top: 0,
		width: 0,
		height: 0,
		source: null
	});
	const reset = () => {
		documents.value = [];
		documentBounds.value = [];
		Object.assign(pages, {});
		documentUsers.value = [];
		isReady.value = false;
		user.name = null;
		user.email = null;
		Object.assign(modules, {});
		activeSelection.value = null;
	};
	const documentScroll = require_vue.reactive({
		scrollTop: 0,
		scrollLeft: 0
	});
	const setExceptionHandler = (handler) => {
		exceptionHandler = typeof handler === "function" ? handler : null;
	};
	const emitException = (payload) => {
		const handler = exceptionHandler || currentConfig.value?.onException;
		if (typeof handler === "function") handler(payload);
	};
	const init = async (config) => {
		reset();
		currentConfig.value = config;
		const { documents: configDocs, modules: configModules, user: configUser, users: configUsers } = config;
		documentUsers.value = configUsers || [];
		Object.assign(user, configUser);
		Object.assign(modules, configModules);
		if (!Object.prototype.hasOwnProperty.call(modules, "comments")) modules.comments = {};
		if (!configDocs?.length && !config.modules.collaboration) {
			const newDoc = await require_src.getFileObject(require_blank_docx.blank_default, "blank.docx", require_DocxZipper.DOCX);
			const newDocConfig = {
				id: require_uuid.v4_default(),
				type: require_DocxZipper.DOCX,
				data: newDoc,
				name: "blank.docx",
				isNewFile: true
			};
			if (config.html) newDocConfig.html = config.html;
			if (config.markdown) newDocConfig.markdown = config.markdown;
			configDocs.push(newDocConfig);
		}
		await initializeDocuments(configDocs);
		isReady.value = true;
	};
	const initializeDocuments = async (docsToProcess = []) => {
		if (!docsToProcess) return [];
		for (let doc of docsToProcess) {
			if (!doc) {
				emitException({
					error: /* @__PURE__ */ new Error("Received empty document entry during initialization."),
					stage: "document-init",
					document: doc
				});
				console.warn("[superdoc] Skipping empty document entry.");
				continue;
			}
			try {
				let docWithData = await _initializeDocumentData(doc);
				if (!docWithData) {
					emitException({
						error: /* @__PURE__ */ new Error("Document could not be initialized with the provided configuration."),
						stage: "document-init",
						document: doc
					});
					console.warn("[superdoc] Skipping document due to invalid configuration:", doc);
					continue;
				}
				const smartDoc = useDocument(docWithData, currentConfig.value);
				documents.value.push(smartDoc);
			} catch (e) {
				emitException({
					error: e,
					stage: "document-init",
					document: doc
				});
				console.warn("[superdoc] Error initializing document:", doc, "with error:", e, "Skipping document.");
			}
		}
	};
	const _blobToFile = (blob, name, type) => {
		return new File([blob], name, { type });
	};
	const _initializeDocumentData = async (doc) => {
		doc = normalizeDocumentEntry(doc);
		if (currentConfig.value?.html) doc.html = currentConfig.value.html;
		if (!doc.data && doc.url && !doc.type) doc.type = require_DocxZipper.DOCX;
		if (currentConfig.value?.modules.collaboration && !doc.isNewFile) return {
			...doc,
			data: null,
			url: null
		};
		if (doc.data instanceof File) {
			let fileName = doc.name;
			const extension = doc.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ? ".docx" : doc.type === "application/pdf" ? ".pdf" : ".bin";
			if (!fileName) fileName = `document${extension}`;
			else if (!fileName.includes(".")) fileName = `${fileName}${extension}`;
			if (doc.data.name !== fileName) {
				const fileObject = _blobToFile(doc.data, fileName, doc.data.type || doc.type);
				return {
					...doc,
					name: fileName,
					data: fileObject
				};
			}
			if (!doc.name) return {
				...doc,
				name: fileName
			};
			return doc;
		} else if (doc.data instanceof Blob) {
			let fileName = doc.name;
			if (!fileName) fileName = `document${doc.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ? ".docx" : doc.type === "application/pdf" ? ".pdf" : ".bin"}`;
			const fileObject = _blobToFile(doc.data, fileName, doc.data.type || doc.type);
			return {
				...doc,
				data: fileObject
			};
		} else if (doc.data) return doc;
		else if (doc.url && doc.type) {
			if (doc.type.toLowerCase() === "docx") doc.type = require_DocxZipper.DOCX;
			else if (doc.type.toLowerCase() === "pdf") doc.type = require_DocxZipper.PDF;
			try {
				const fileObject = await require_src.getFileObject(doc.url, doc.name || "document", doc.type);
				return {
					...doc,
					data: fileObject
				};
			} catch (err) {
				const message = err instanceof Error ? err.message : String(err);
				console.debug("[SuperDoc] Failed to fetch document from URL:", message);
				throw err;
			}
		}
		return null;
	};
	const areDocumentsReady = require_vue.computed(() => {
		for (let obj of documents.value.filter((doc) => doc.type === "pdf")) if (!obj.isReady) return false;
		return true;
	});
	const getDocument = (documentId) => documents.value.find((doc) => doc.id === documentId);
	const getPageBounds = (documentId, page) => {
		const matchedPage = pages[documentId];
		if (!matchedPage) return;
		const pageInfo = matchedPage.find((p) => p.page == page);
		if (!pageInfo || !pageInfo.container) return;
		const { height } = pageInfo.container.getBoundingClientRect();
		return { top: height * (page - 1) };
	};
	const handlePageReady = (documentId, index, containerBounds) => {
		if (!pages[documentId]) pages[documentId] = [];
		pages[documentId].push({
			page: index,
			containerBounds
		});
		const doc = getDocument(documentId);
		if (!doc) return;
		doc.pageContainers.push({
			page: index,
			containerBounds
		});
	};
	return {
		commentsStore,
		documents,
		documentBounds,
		pages,
		documentUsers,
		users,
		activeZoom,
		documentScroll,
		isInternal,
		selectionPosition,
		activeSelection,
		isReady,
		user,
		modules,
		areDocumentsReady,
		init,
		setExceptionHandler,
		reset,
		handlePageReady,
		getDocument,
		getPageBounds
	};
});
const groupChanges = (changes) => {
	const markMetaKeys = {
		trackInsert: "insertedMark",
		trackDelete: "deletionMark",
		trackFormat: "formatMark"
	};
	const byId = /* @__PURE__ */ new Map();
	for (const change of changes) {
		const id = change.mark.attrs.id;
		if (!byId.has(id)) byId.set(id, []);
		byId.get(id).push(change);
	}
	const grouped = [];
	for (const [, group] of byId) {
		if (group.length === 1) {
			const c = group[0];
			const key = markMetaKeys[c.mark.type.name];
			grouped.push({
				from: c.from,
				to: c.to,
				[key]: c
			});
			continue;
		}
		const processed = /* @__PURE__ */ new Set();
		for (let i = 0; i < group.length; i++) {
			if (processed.has(i)) continue;
			const c1 = group[i];
			const c1Key = markMetaKeys[c1.mark.type.name];
			const c2 = group[i + 1];
			if (c2 && !processed.has(i + 1) && c1.to === c2.from && c1.mark.type.name !== c2.mark.type.name) {
				const c2Key = markMetaKeys[c2.mark.type.name];
				grouped.push({
					from: c1.from,
					to: c2.to,
					[c1Key]: c1,
					[c2Key]: c2
				});
				processed.add(i);
				processed.add(i + 1);
				continue;
			}
			let foundMatch = false;
			for (let j = i + 1; j < group.length; j++) {
				if (processed.has(j)) continue;
				const cj = group[j];
				if (c1.mark.type.name !== cj.mark.type.name) {
					const cjKey = markMetaKeys[cj.mark.type.name];
					grouped.push({
						from: Math.min(c1.from, cj.from),
						to: Math.max(c1.to, cj.to),
						[c1Key]: c1,
						[cjKey]: cj
					});
					processed.add(i);
					processed.add(j);
					foundMatch = true;
					break;
				}
			}
			if (!foundMatch) {
				grouped.push({
					from: c1.from,
					to: c1.to,
					[c1Key]: c1
				});
				processed.add(i);
			}
		}
	}
	return grouped;
};
const useCommentsStore = defineStore("comments", () => {
	const superdocStore = useSuperdocStore();
	const commentsConfig = require_vue.reactive({
		name: "comments",
		readOnly: false,
		allowResolve: true,
		showResolved: false
	});
	const viewingVisibility = require_vue.reactive({
		documentMode: "editing",
		commentsVisible: false,
		trackChangesVisible: false
	});
	const isDebugging = false;
	const debounceTimers = {};
	const COMMENT_EVENTS = require_src.comments_module_events;
	const hasInitializedComments = require_vue.ref(false);
	const hasSyncedCollaborationComments = require_vue.ref(false);
	const commentsParentElement = require_vue.ref(null);
	const hasInitializedLocations = require_vue.ref(false);
	const activeComment = require_vue.ref(null);
	const editingCommentId = require_vue.ref(null);
	const commentDialogs = require_vue.ref([]);
	const overlappingComments = require_vue.ref([]);
	const overlappedIds = /* @__PURE__ */ new Set([]);
	const suppressInternalExternal = require_vue.ref(true);
	const currentCommentText = require_vue.ref("");
	const commentsList = require_vue.ref([]);
	const isCommentsListVisible = require_vue.ref(false);
	const editorCommentIds = require_vue.ref([]);
	const editorCommentPositions = require_vue.ref({});
	const isCommentHighlighted = require_vue.ref(false);
	const floatingCommentsOffset = require_vue.ref(0);
	const sortedConversations = require_vue.ref([]);
	const visibleConversations = require_vue.ref([]);
	const skipSelectionUpdate = require_vue.ref(false);
	const isFloatingCommentsReady = require_vue.ref(false);
	const generalCommentIds = require_vue.ref([]);
	const pendingComment = require_vue.ref(null);
	const isViewingMode = require_vue.computed(() => viewingVisibility.documentMode === "viewing");
	const init = (config = {}) => {
		const updatedConfig = {
			...commentsConfig,
			...config
		};
		Object.assign(commentsConfig, updatedConfig);
		suppressInternalExternal.value = commentsConfig.suppressInternalExternal || false;
		if (config.comments && config.comments.length) commentsList.value = config.comments?.map((c) => useComment(c)) || [];
	};
	const getComment = (id) => {
		if (id === void 0 || id === null) return null;
		return commentsList.value.find((c) => c.commentId == id || c.importedId == id);
	};
	const getThreadParent = (comment) => {
		if (!comment?.parentCommentId) return comment;
		return getComment(comment.parentCommentId);
	};
	const isRangeThreadedComment = (comment) => {
		if (!comment) return false;
		return comment.threadingStyleOverride === "range-based" || comment.threadingMethod === "range-based" || comment.originalXmlStructure?.hasCommentsExtended === false;
	};
	const shouldThreadWithTrackedChange = (comment) => {
		if (!comment?.trackedChangeParentId) return false;
		if (!isRangeThreadedComment(comment)) return false;
		const trackedChange = getComment(comment.trackedChangeParentId);
		return Boolean(trackedChange?.trackedChange);
	};
	const getCommentPositionKey = (commentOrId) => {
		if (!commentOrId) return null;
		if (typeof commentOrId === "object") return commentOrId.importedId ?? commentOrId.commentId ?? null;
		return commentOrId;
	};
	const normalizeCommentId = (id) => id === void 0 || id === null ? null : String(id);
	const getCommentAliasIds = (commentOrId) => {
		if (commentOrId === void 0 || commentOrId === null) return [];
		const rawId = typeof commentOrId === "object" ? null : commentOrId;
		const comment = typeof commentOrId === "object" ? commentOrId : getComment(commentOrId);
		const seen = /* @__PURE__ */ new Set();
		return [
			rawId,
			getCommentPositionKey(comment),
			comment?.commentId,
			comment?.importedId
		].map((id) => normalizeCommentId(id)).filter((id) => {
			if (!id || seen.has(id)) return false;
			seen.add(id);
			return true;
		});
	};
	const resolveCommentPositionEntry = (commentOrId, preferredId) => {
		const currentPositions = editorCommentPositions.value || {};
		const seen = /* @__PURE__ */ new Set();
		for (const key of [preferredId, ...getCommentAliasIds(commentOrId)].map((id) => normalizeCommentId(id)).filter(Boolean)) {
			if (seen.has(key)) continue;
			seen.add(key);
			const entry = currentPositions[key];
			if (entry !== void 0) return {
				key,
				entry
			};
		}
		return {
			key: null,
			entry: null
		};
	};
	const clearResolvedMetadata = (comment) => {
		if (!comment) return;
		comment.resolvedTime = null;
		comment.resolvedByEmail = null;
		comment.resolvedByName = null;
	};
	const isEditorBackedComment = (comment) => {
		const source = comment?.selection?.source;
		if (source == null) return true;
		return source === "super-editor";
	};
	const isTrackedChangeThread = (comment) => Boolean(comment?.trackedChange) || Boolean(comment?.trackedChangeParentId);
	const syncTrackedChangePositionsWithDocument = ({ documentId, editor } = {}) => {
		if (!editor?.state) return 0;
		if (!commentsList.value?.length) return 0;
		const currentPositions = editorCommentPositions.value || {};
		if (!Object.keys(currentPositions).length) return 0;
		const resolveExistingPositionKey = (aliasIds) => aliasIds.find((key) => currentPositions[key] !== void 0) ?? null;
		const candidateRootPositionKeys = /* @__PURE__ */ new Set();
		const rootAliasesByPositionKey = /* @__PURE__ */ new Map();
		commentsList.value.forEach((comment) => {
			if (!comment?.trackedChange) return;
			if (documentId) {
				const resolvedDocumentId = comment?.fileId ?? null;
				if (resolvedDocumentId && resolvedDocumentId !== documentId) return;
			}
			const aliasIds = getCommentAliasIds(comment);
			const normalizedPositionKey = resolveExistingPositionKey(aliasIds);
			if (!normalizedPositionKey) return;
			candidateRootPositionKeys.add(normalizedPositionKey);
			rootAliasesByPositionKey.set(normalizedPositionKey, new Set(aliasIds));
		});
		if (!candidateRootPositionKeys.size) return 0;
		const trackedIds = new Set(require_src.getTrackChanges(editor.state).map(({ mark }) => mark?.attrs?.id).filter((id) => id !== void 0 && id !== null).map((id) => String(id)));
		const staleRootPositionKeys = new Set(Array.from(candidateRootPositionKeys).filter((positionKey) => {
			const aliases = rootAliasesByPositionKey.get(positionKey) ?? new Set([positionKey]);
			return !Array.from(aliases).some((alias) => trackedIds.has(alias));
		}));
		if (!staleRootPositionKeys.size) return 0;
		const staleRootAliasIds = /* @__PURE__ */ new Set();
		staleRootPositionKeys.forEach((positionKey) => {
			(rootAliasesByPositionKey.get(positionKey) ?? new Set([positionKey])).forEach((alias) => staleRootAliasIds.add(alias));
		});
		const stalePositionKeys = new Set(staleRootPositionKeys);
		commentsList.value.forEach((comment) => {
			const normalizedPositionKey = resolveExistingPositionKey(getCommentAliasIds(comment));
			if (!normalizedPositionKey) return;
			if ([comment?.trackedChangeParentId, comment?.parentCommentId].map((id) => normalizeCommentId(id)).filter(Boolean).some((id) => staleRootAliasIds.has(id))) stalePositionKeys.add(normalizedPositionKey);
		});
		const nextPositions = { ...currentPositions };
		stalePositionKeys.forEach((key) => {
			delete nextPositions[key];
		});
		editorCommentPositions.value = nextPositions;
		if (activeComment.value !== void 0 && activeComment.value !== null) {
			const activeCommentModel = getComment(activeComment.value);
			const activeAliases = new Set(getCommentAliasIds(activeCommentModel ?? activeComment.value));
			const activeParentKeys = [activeCommentModel?.trackedChangeParentId, activeCommentModel?.parentCommentId].map((id) => normalizeCommentId(id)).filter(Boolean);
			if (Array.from(activeAliases).some((id) => staleRootAliasIds.has(id)) || activeParentKeys.some((id) => staleRootAliasIds.has(id))) activeComment.value = null;
		}
		return stalePositionKeys.size;
	};
	const syncResolvedCommentsWithDocument = () => {
		const docPositions = editorCommentPositions.value || {};
		const activeKeys = new Set(Object.keys(docPositions));
		if (!activeKeys.size) return;
		commentsList.value.forEach((comment) => {
			const { key } = resolveCommentPositionEntry(comment);
			if (!key) return;
			if (activeKeys.has(String(key)) && comment.resolvedTime && isEditorBackedComment(comment) && !isTrackedChangeThread(comment)) clearResolvedMetadata(comment);
		});
	};
	require_vue.watch(editorCommentPositions, () => {
		syncResolvedCommentsWithDocument();
	});
	require_vue.watch(commentsList, () => {
		syncResolvedCommentsWithDocument();
	}, { deep: false });
	const getCommentPositionRange = (position) => {
		if (!position) return null;
		const start = position.start ?? position.pos ?? position.from;
		const end = position.end ?? position.to ?? start;
		if (!Number.isFinite(start) || !Number.isFinite(end)) return null;
		return {
			start,
			end
		};
	};
	const getCommentPosition = (commentOrId) => {
		return resolveCommentPositionEntry(commentOrId).entry ?? null;
	};
	const getCommentAnchoredText = (commentOrId, options = {}) => {
		const comment = typeof commentOrId === "object" ? commentOrId : getComment(commentOrId);
		if (!comment) return null;
		const range = getCommentPositionRange(resolveCommentPositionEntry(commentOrId).entry ?? null);
		if (!range) return null;
		const docNode = (superdocStore.getDocument(comment.fileId)?.getEditor?.())?.state?.doc;
		if (!docNode?.textBetween) return null;
		const separator = options.separator ?? " ";
		const text = docNode.textBetween(range.start, range.end, separator, separator);
		return options.trim === false ? text : text?.trim();
	};
	const getCommentAnchorData = (commentOrId, options = {}) => {
		const position = getCommentPosition(commentOrId);
		if (!position) return null;
		return {
			position,
			anchoredText: getCommentAnchoredText(commentOrId, options)
		};
	};
	const isThreadVisible = (comment) => {
		if (!isViewingMode.value) return true;
		const parent = getThreadParent(comment);
		if (!parent && comment?.parentCommentId) return false;
		return Boolean(parent?.trackedChange) || Boolean(comment?.trackedChangeParentId) ? viewingVisibility.trackChangesVisible : viewingVisibility.commentsVisible;
	};
	const setActiveComment = (superdoc, id) => {
		const activeEditor = superdoc?.activeEditor;
		if (id === void 0 || id === null) {
			activeComment.value = null;
			activeEditor?.commands?.setActiveComment({ commentId: null });
			return;
		}
		const comment = getComment(id);
		if (comment) activeComment.value = comment.commentId;
		activeEditor?.commands?.setActiveComment({ commentId: activeComment.value });
	};
	const handleTrackedChangeUpdate = ({ superdoc, params }) => {
		const { event, changeId, trackedChangeText, trackedChangeType, deletedText, authorEmail, authorImage, date, author: authorName, importedAuthor, documentId, coords } = params;
		const comment = getPendingComment({
			documentId,
			commentId: changeId,
			trackedChange: true,
			trackedChangeText,
			trackedChangeType,
			deletedText,
			createdTime: date,
			creatorName: authorName,
			creatorEmail: authorEmail,
			creatorImage: authorImage,
			isInternal: false,
			importedAuthor,
			selection: {
				source: "super-editor",
				selectionBounds: coords
			}
		});
		if (event === "add") {
			const existing = commentsList.value.find((c) => c.commentId === changeId);
			if (existing) {
				existing.trackedChangeText = trackedChangeText ?? null;
				existing.trackedChangeType = trackedChangeType ?? null;
				existing.deletedText = deletedText ?? null;
				const emitData = {
					type: COMMENT_EVENTS.UPDATE,
					comment: existing.getValues()
				};
				syncCommentsToClients(superdoc, emitData);
				debounceEmit(changeId, emitData, superdoc);
				return;
			}
			addComment({
				superdoc,
				comment
			});
		} else if (event === "update") {
			const existingTrackedChange = commentsList.value.find((comment$1) => comment$1.commentId === changeId);
			if (!existingTrackedChange) return;
			existingTrackedChange.trackedChangeText = trackedChangeText ?? null;
			existingTrackedChange.trackedChangeType = trackedChangeType ?? null;
			existingTrackedChange.deletedText = deletedText ?? null;
			const emitData = {
				type: COMMENT_EVENTS.UPDATE,
				comment: existingTrackedChange.getValues()
			};
			syncCommentsToClients(superdoc, emitData);
			debounceEmit(changeId, emitData, superdoc);
		} else if (event === "resolve") {
			const existingTrackedChange = commentsList.value.find((comment$1) => comment$1.commentId === changeId);
			if (!existingTrackedChange || existingTrackedChange.resolvedTime) return;
			existingTrackedChange.resolveComment({
				email: params.resolvedByEmail ?? superdoc?.user?.email ?? null,
				name: params.resolvedByName ?? superdoc?.user?.name ?? null,
				superdoc
			});
		}
	};
	const debounceEmit = (commentId, event, superdoc, delay = 1e3) => {
		if (debounceTimers[commentId]) clearTimeout(debounceTimers[commentId]);
		debounceTimers[commentId] = setTimeout(() => {
			if (superdoc) superdoc.emit("comments-update", event);
			delete debounceTimers[commentId];
		}, delay);
	};
	const showAddComment = (superdoc) => {
		const event = { type: COMMENT_EVENTS.PENDING };
		superdoc.emit("comments-update", event);
		const selection = { ...superdocStore.activeSelection };
		selection.selectionBounds = { ...selection.selectionBounds };
		if (superdocStore.selectionPosition?.source && superdocStore.selectionPosition.source !== "pdf") superdocStore.selectionPosition.source = null;
		pendingComment.value = getPendingComment({
			selection,
			documentId: selection.documentId,
			parentCommentId: null
		});
		if (!superdoc.config.isInternal) pendingComment.value.isInternal = false;
		if (superdoc.activeEditor?.commands) superdoc.activeEditor.commands.insertComment({
			...pendingComment.value.getValues(),
			commentId: "pending",
			skipEmit: true
		});
		if (pendingComment.value.selection.source === "super-editor" && superdocStore.selectionPosition) superdocStore.selectionPosition.source = "super-editor";
		activeComment.value = pendingComment.value.commentId;
	};
	const getPositionSortValue = (comment) => {
		const position = resolveCommentPositionEntry(comment).entry;
		if (!position) return null;
		if (Number.isFinite(position.start)) return position.start;
		if (Number.isFinite(position.pos)) return position.pos;
		if (Number.isFinite(position.from)) return position.from;
		if (Number.isFinite(position.to)) return position.to;
		return null;
	};
	const compareByCreatedTime = (a, b) => (a.createdTime ?? 0) - (b.createdTime ?? 0);
	const compareByPosition = (a, b) => {
		const posA = getPositionSortValue(a);
		const posB = getPositionSortValue(b);
		const hasA = Number.isFinite(posA);
		const hasB = Number.isFinite(posB);
		if (hasA && hasB && posA !== posB) return posA - posB;
		if (hasA && !hasB) return -1;
		if (!hasA && hasB) return 1;
		return compareByCreatedTime(a, b);
	};
	const buildGroupedComments = (sorter) => {
		const parentComments = [];
		const resolvedComments = [];
		const childCommentMap = /* @__PURE__ */ new Map();
		commentsList.value.forEach((comment) => {
			if (!isThreadVisible(comment)) return;
			const trackedChangeParentId = shouldThreadWithTrackedChange(comment) ? comment.trackedChangeParentId : null;
			const parentId = comment.parentCommentId || trackedChangeParentId;
			if (comment.resolvedTime) resolvedComments.push(comment);
			else if (!parentId && !comment.resolvedTime) parentComments.push({ ...comment });
			else if (parentId) {
				if (!childCommentMap.has(parentId)) childCommentMap.set(parentId, []);
				childCommentMap.get(parentId).push(comment);
			}
		});
		return {
			parentComments: parentComments.sort(sorter),
			resolvedComments: resolvedComments.sort(sorter)
		};
	};
	const getGroupedComments = require_vue.computed(() => buildGroupedComments(compareByCreatedTime));
	const getCommentsByPosition = require_vue.computed(() => buildGroupedComments(compareByPosition));
	const hasOverlapId = (id) => overlappedIds.includes(id);
	const documentsWithConverations = require_vue.computed(() => {
		return superdocStore.documents;
	});
	const getConfig = require_vue.computed(() => {
		return commentsConfig;
	});
	const getCommentLocation = (selection, parent) => {
		const containerBounds = selection.getContainerLocation(parent);
		return {
			top: containerBounds.top + selection.selectionBounds.top,
			left: containerBounds.left + selection.selectionBounds.left
		};
	};
	const getPendingComment = ({ selection, documentId, parentCommentId, ...options }) => {
		return _getNewcomment({
			selection,
			documentId,
			parentCommentId,
			...options
		});
	};
	const _getNewcomment = ({ selection, documentId, parentCommentId, ...options }) => {
		let activeDocument;
		if (documentId) activeDocument = superdocStore.getDocument(documentId);
		else if (selection) activeDocument = superdocStore.getDocument(selection.documentId);
		if (!activeDocument) activeDocument = superdocStore.documents[0];
		return useComment({
			fileId: activeDocument.id,
			fileType: activeDocument.type,
			parentCommentId,
			creatorEmail: superdocStore.user.email,
			creatorName: superdocStore.user.name,
			creatorImage: superdocStore.user.image,
			commentText: currentCommentText.value,
			selection,
			...options
		});
	};
	const removePendingComment = (superdoc) => {
		currentCommentText.value = "";
		pendingComment.value = null;
		activeComment.value = null;
		superdocStore.selectionPosition = null;
		superdoc.activeEditor?.commands.removeComment({ commentId: "pending" });
	};
	const addComment = ({ superdoc, comment, skipEditorUpdate = false }) => {
		let parentComment = commentsList.value.find((c) => c.commentId === activeComment.value);
		if (!parentComment) parentComment = comment;
		const newComment = useComment(comment.getValues());
		if (pendingComment.value) newComment.setText({
			text: currentCommentText.value,
			suppressUpdate: true
		});
		else newComment.setText({
			text: comment.commentText,
			suppressUpdate: true
		});
		newComment.selection.source = pendingComment.value?.selection?.source ?? newComment.selection.source;
		if (parentComment) newComment.isInternal = parentComment.isInternal;
		if (!superdoc.config.isInternal) newComment.isInternal = false;
		commentsList.value.push(newComment);
		removePendingComment(superdoc);
		if (!skipEditorUpdate && !comment.trackedChange && superdoc.activeEditor?.commands && !comment.parentCommentId) superdoc.activeEditor.commands.insertComment({
			...newComment.getValues(),
			skipEmit: true
		});
		const event = {
			type: COMMENT_EVENTS.ADD,
			comment: newComment.getValues()
		};
		syncCommentsToClients(superdoc, event);
		superdoc.emit("comments-update", event);
	};
	const deleteComment = ({ commentId: commentIdToDelete, superdoc }) => {
		const commentIndex = commentsList.value.findIndex((c) => c.commentId === commentIdToDelete);
		const comment = commentsList.value[commentIndex];
		if (!comment) return;
		const { commentId, importedId } = comment;
		const { fileId } = comment;
		superdoc.activeEditor?.commands?.removeComment({
			commentId,
			importedId
		});
		commentsList.value.splice(commentIndex, 1);
		const childCommentIds = commentsList.value.filter((c) => c.parentCommentId === commentId).map((c) => c.commentId || c.importedId);
		commentsList.value = commentsList.value.filter((c) => !childCommentIds.includes(c.commentId));
		if (activeComment.value === commentId || childCommentIds.includes(activeComment.value)) activeComment.value = null;
		const event = {
			type: COMMENT_EVENTS.DELETED,
			comment: comment.getValues(),
			changes: [{
				key: "deleted",
				commentId,
				fileId
			}]
		};
		superdoc.emit("comments-update", event);
		syncCommentsToClients(superdoc, event);
	};
	const cancelComment = (superdoc) => {
		removePendingComment(superdoc);
	};
	const processLoadedDocxComments = async ({ superdoc, editor, comments, documentId }) => {
		const document$1 = superdocStore.getDocument(documentId);
		if (document$1?.commentThreadingProfile) document$1.commentThreadingProfile.value = editor?.converter?.commentThreadingProfile || null;
		comments.forEach((comment) => {
			const textElements = Array.isArray(comment.elements) ? comment.elements : [];
			const htmlContent = getHtmlFromComment(textElements);
			if (!htmlContent && !comment.trackedChange) return;
			const creatorName = comment.creatorName.replace("(imported)", "");
			const importedName = `${creatorName} (imported)`;
			addComment({
				superdoc,
				comment: useComment({
					fileId: documentId,
					fileType: document$1.type,
					docxCommentJSON: textElements.length ? textElements : null,
					commentId: comment.commentId,
					isInternal: false,
					parentCommentId: comment.parentCommentId,
					trackedChangeParentId: comment.trackedChangeParentId,
					creatorName,
					createdTime: comment.createdTime,
					creatorEmail: comment.creatorEmail,
					importedAuthor: {
						name: importedName,
						email: comment.creatorEmail
					},
					commentText: htmlContent,
					resolvedTime: comment.isDone ? Date.now() : null,
					resolvedByEmail: comment.isDone ? comment.creatorEmail : null,
					resolvedByName: comment.isDone ? importedName : null,
					trackedChange: comment.trackedChange || false,
					trackedChangeText: comment.trackedChangeText,
					trackedChangeType: comment.trackedChangeType,
					deletedText: comment.trackedDeletedText,
					origin: comment.origin || "word",
					threadingMethod: comment.threadingMethod,
					threadingStyleOverride: comment.threadingStyleOverride,
					threadingParentCommentId: comment.threadingParentCommentId,
					originalXmlStructure: comment.originalXmlStructure
				})
			});
		});
		setTimeout(() => {
			createCommentForTrackChanges(editor, superdoc);
		}, 0);
	};
	const createCommentForTrackChanges = (editor, superdoc) => {
		const trackedChanges = require_src.getTrackChanges(editor.state);
		const groupedChanges = groupChanges(trackedChanges);
		const existingIds = new Set(commentsList.value.map((c) => c.commentId));
		const changesByIdMap = /* @__PURE__ */ new Map();
		for (const change of trackedChanges) {
			const id = change.mark.attrs.id;
			if (!changesByIdMap.has(id)) changesByIdMap.set(id, []);
			changesByIdMap.get(id).push(change);
		}
		const documentId = editor.options.documentId;
		groupedChanges.forEach(({ insertedMark, deletionMark, formatMark }) => {
			const id = insertedMark?.mark.attrs.id || deletionMark?.mark.attrs.id || formatMark?.mark.attrs.id;
			if (!id || existingIds.has(id)) return;
			const params = require_src.createOrUpdateTrackedChangeComment({
				event: "add",
				marks: {
					...insertedMark && { insertedMark: insertedMark.mark },
					...deletionMark && { deletionMark: deletionMark.mark },
					...formatMark && { formatMark: formatMark.mark }
				},
				nodes: [],
				newEditorState: editor.state,
				documentId,
				trackedChangesForId: changesByIdMap.get(id) || []
			});
			if (params) {
				handleTrackedChangeUpdate({
					superdoc,
					params
				});
				existingIds.add(id);
			}
		});
		const { tr } = editor.view.state;
		tr.setMeta(require_src.CommentsPluginKey, { type: "force" });
		editor.view.dispatch(tr);
	};
	const normalizeDocxSchemaForExport = (value) => {
		if (!value) return [];
		return (Array.isArray(value) ? value : [value]).filter(Boolean);
	};
	const translateCommentsForExport = () => {
		const processedComments = [];
		commentsList.value.forEach((comment) => {
			const values = comment.getValues();
			const richText = values.commentText;
			const docxSchema = normalizeDocxSchemaForExport(values.docxCommentJSON);
			const schema = docxSchema.length ? docxSchema : convertHtmlToSchema(richText);
			processedComments.push({
				...values,
				commentJSON: schema
			});
		});
		return processedComments;
	};
	const convertHtmlToSchema = (commentHTML) => {
		const json = new require_src.Editor({
			mode: "text",
			isHeadless: true,
			content: commentHTML,
			extensions: require_src.getRichTextExtensions()
		}).getJSON();
		return Array.isArray(json?.content) ? json.content.filter(Boolean) : [];
	};
	const handleEditorLocationsUpdate = (allCommentPositions) => {
		if (allCommentPositions == null) return;
		editorCommentPositions.value = allCommentPositions;
	};
	const clearEditorCommentPositions = () => {
		editorCommentPositions.value = {};
	};
	const getFloatingComments = require_vue.computed(() => {
		return getGroupedComments.value?.parentComments.filter((c) => !c.resolvedTime).filter((c) => {
			if (!isEditorBackedComment(c)) return true;
			return Boolean(resolveCommentPositionEntry(c).entry);
		});
	});
	const setViewingVisibility = ({ documentMode, commentsVisible, trackChangesVisible } = {}) => {
		if (typeof documentMode === "string") viewingVisibility.documentMode = documentMode;
		if (typeof commentsVisible === "boolean") viewingVisibility.commentsVisible = commentsVisible;
		if (typeof trackChangesVisible === "boolean") viewingVisibility.trackChangesVisible = trackChangesVisible;
	};
	const normalizeCommentForEditor = (node) => {
		if (Array.isArray(node)) return node.map((child) => normalizeCommentForEditor(child)).flat().filter(Boolean);
		if (!node || typeof node !== "object") return node;
		const stripTextStyleAttrs = (attrs) => {
			if (!attrs) return attrs;
			const rest = { ...attrs };
			delete rest.fontSize;
			delete rest.fontFamily;
			delete rest.eastAsiaFontFamily;
			return Object.keys(rest).length ? rest : void 0;
		};
		const normalizeMark = (mark) => {
			if (!mark) return mark;
			const typeName = typeof mark.type === "string" ? mark.type : mark.type?.name;
			const attrs = mark?.attrs ? { ...mark.attrs } : void 0;
			if (typeName === "textStyle" && attrs) return {
				...mark,
				attrs: stripTextStyleAttrs(attrs)
			};
			return {
				...mark,
				attrs
			};
		};
		const cloneMarks = (marks) => Array.isArray(marks) ? marks.filter(Boolean).map((mark) => normalizeMark(mark)) : void 0;
		const cloneAttrs = (attrs) => attrs && typeof attrs === "object" ? { ...attrs } : void 0;
		if (!Array.isArray(node.content)) return {
			type: node.type,
			...node.text !== void 0 ? { text: node.text } : {},
			...node.attrs ? { attrs: cloneAttrs(node.attrs) } : {},
			...node.marks ? { marks: cloneMarks(node.marks) } : {}
		};
		const normalizedChildren = node.content.map((child) => normalizeCommentForEditor(child)).flat().filter(Boolean);
		if (node.type === "run") return normalizedChildren;
		return {
			type: node.type,
			...node.attrs ? { attrs: cloneAttrs(node.attrs) } : {},
			...node.marks ? { marks: cloneMarks(node.marks) } : {},
			content: normalizedChildren
		};
	};
	const getHtmlFromComment = (commentTextElements) => {
		const elementsArray = Array.isArray(commentTextElements) ? commentTextElements : commentTextElements ? [commentTextElements] : [];
		if (!elementsArray.some((element) => element?.content?.length)) return;
		try {
			const normalizedContent = normalizeCommentForEditor(elementsArray);
			const contentArray = Array.isArray(normalizedContent) ? normalizedContent : normalizedContent ? [normalizedContent] : [];
			if (!contentArray.length) return null;
			return new require_src.Editor({
				mode: "text",
				isHeadless: true,
				content: {
					type: "doc",
					content: contentArray
				},
				loadFromSchema: true,
				extensions: require_src.getRichTextExtensions()
			}).getHTML();
		} catch (error) {
			console.warn("Failed to convert comment", error);
			return;
		}
	};
	return {
		COMMENT_EVENTS,
		isDebugging,
		hasInitializedComments,
		hasSyncedCollaborationComments,
		editingCommentId,
		activeComment,
		commentDialogs,
		overlappingComments,
		overlappedIds,
		suppressInternalExternal,
		pendingComment,
		currentCommentText,
		commentsList,
		isCommentsListVisible,
		generalCommentIds,
		editorCommentIds,
		commentsParentElement,
		editorCommentPositions,
		hasInitializedLocations,
		isCommentHighlighted,
		floatingCommentsOffset,
		sortedConversations,
		visibleConversations,
		skipSelectionUpdate,
		isFloatingCommentsReady,
		getConfig,
		documentsWithConverations,
		getGroupedComments,
		getCommentsByPosition,
		getFloatingComments,
		getCommentAliasIds,
		getCommentPositionKey,
		getCommentPosition,
		getCommentAnchoredText,
		getCommentAnchorData,
		resolveCommentPositionEntry,
		init,
		setViewingVisibility,
		getComment,
		setActiveComment,
		getCommentLocation,
		hasOverlapId,
		getPendingComment,
		showAddComment,
		addComment,
		cancelComment,
		deleteComment,
		removePendingComment,
		processLoadedDocxComments,
		translateCommentsForExport,
		handleEditorLocationsUpdate,
		clearEditorCommentPositions,
		handleTrackedChangeUpdate,
		syncTrackedChangePositionsWithDocument
	};
});
var user_check_solid_default = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 512\"><!--!Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d=\"M96 128a128 128 0 1 1 256 0A128 128 0 1 1 96 128zM0 482.3C0 383.8 79.8 304 178.3 304l91.4 0C368.2 304 448 383.8 448 482.3c0 16.4-13.3 29.7-29.7 29.7L29.7 512C13.3 512 0 498.7 0 482.3zM625 177L497 305c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L591 143c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z\"/></svg>";
var users_solid_default = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 512\"><!--!Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d=\"M144 0a80 80 0 1 1 0 160A80 80 0 1 1 144 0zM512 0a80 80 0 1 1 0 160A80 80 0 1 1 512 0zM0 298.7C0 239.8 47.8 192 106.7 192l42.7 0c15.9 0 31 3.5 44.6 9.7c-1.3 7.2-1.9 14.7-1.9 22.3c0 38.2 16.8 72.5 43.3 96c-.2 0-.4 0-.7 0L21.3 320C9.6 320 0 310.4 0 298.7zM405.3 320c-.2 0-.4 0-.7 0c26.6-23.5 43.3-57.8 43.3-96c0-7.6-.7-15-1.9-22.3c13.6-6.3 28.7-9.7 44.6-9.7l42.7 0C592.2 192 640 239.8 640 298.7c0 11.8-9.6 21.3-21.3 21.3l-213.3 0zM224 224a96 96 0 1 1 192 0 96 96 0 1 1 -192 0zM128 485.3C128 411.7 187.7 352 261.3 352l117.3 0C452.3 352 512 411.7 512 485.3c0 14.7-11.9 26.7-26.7 26.7l-330.7 0c-14.7 0-26.7-11.9-26.7-26.7z\"/></svg>";
const superdocIcons = {
	comment: require_src.comment_solid_default,
	caretDown: require_src.caret_down_solid_default,
	internal: user_check_solid_default,
	external: users_solid_default,
	markDone: require_src.check_solid_default,
	acceptChange: require_src.check_solid_default,
	rejectChange: require_src.xmark_solid_default,
	overflow: require_src.ellipsis_vertical_solid_default
};
const DEFAULT_UI_FONT_FAMILY = "Arial, Helvetica, sans-serif";
function useUiFontFamily() {
	const instance = require_vue.getCurrentInstance();
	return { uiFontFamily: require_vue.computed(() => {
		const configured = instance?.proxy?.$superdoc?.config?.uiDisplayFallbackFont;
		if (typeof configured === "string" && configured.trim()) return configured.trim();
		return DEFAULT_UI_FONT_FAMILY;
	}) };
}
var _hoisted_1$17 = { class: "comments-dropdown" };
var _hoisted_2$11 = ["onClick"];
var _hoisted_3$8 = {
	key: 0,
	class: "comments-dropdown__option-icon"
};
var _hoisted_4$5 = ["innerHTML"];
var _hoisted_5$3 = { class: "comments-dropdown__option-label" };
var _sfc_main$19 = {
	__name: "CommentsDropdown",
	props: {
		options: {
			type: Array,
			default: () => []
		},
		disabled: {
			type: Boolean,
			default: false
		},
		contentStyle: {
			type: Object,
			default: () => ({})
		}
	},
	emits: ["select"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const isOpen = require_vue.ref(false);
		const triggerRef = require_vue.ref(null);
		const menuRef = require_vue.ref(null);
		const menuPosition = require_vue.ref({
			top: "0px",
			left: "0px"
		});
		const menuStyle = require_vue.computed(() => ({
			...props.contentStyle,
			position: "fixed",
			top: menuPosition.value.top,
			left: menuPosition.value.left,
			zIndex: 1200
		}));
		const setOpen = (value) => {
			if (props.disabled && value) return;
			isOpen.value = value;
		};
		const toggle = () => {
			if (props.disabled) return;
			setOpen(!isOpen.value);
		};
		const close = () => {
			if (!isOpen.value) return;
			setOpen(false);
		};
		const updateMenuPosition = () => {
			if (!triggerRef.value) return;
			const rect = triggerRef.value.getBoundingClientRect();
			const menuWidth = menuRef.value?.offsetWidth ?? 0;
			const viewportWidth = window.innerWidth || document.documentElement.clientWidth || 0;
			const gutter = 8;
			let left = rect.left;
			const maxLeft = Math.max(gutter, viewportWidth - menuWidth - gutter);
			left = Math.min(Math.max(gutter, left), maxLeft);
			menuPosition.value = {
				top: `${rect.bottom + 4}px`,
				left: `${left}px`
			};
		};
		const handleTriggerClick = (event) => {
			event.stopPropagation();
			toggle();
		};
		const onOptionClick = (option) => {
			if (option?.disabled) return;
			emit("select", option?.key, option);
			close();
		};
		const hasIcon = (option) => Boolean(option?.iconString) || Boolean(option?.icon);
		const renderIcon = (option) => {
			if (option?.iconString) return option.iconString;
			if (typeof option?.icon === "function") return option.icon(option);
			return option?.icon || null;
		};
		const OptionIcon = require_vue.defineComponent({
			name: "CommentsDropdownOptionIcon",
			props: { option: {
				type: Object,
				required: true
			} },
			setup(componentProps) {
				return () => renderIcon(componentProps.option);
			}
		});
		const handlePointerDown = (event) => {
			if (!isOpen.value) return;
			const target = event.target;
			if (!(target instanceof Element)) return;
			const insideTrigger = triggerRef.value?.contains(target);
			const insideMenu = menuRef.value?.contains(target);
			if (insideTrigger || insideMenu) return;
			close();
		};
		const handleEscape = (event) => {
			if (event.key !== "Escape") return;
			close();
		};
		require_vue.watch(isOpen, async (open$1) => {
			if (!open$1) return;
			await require_vue.nextTick();
			updateMenuPosition();
		});
		require_vue.watch(isOpen, (open$1) => {
			if (open$1) {
				document.addEventListener("pointerdown", handlePointerDown, true);
				document.addEventListener("keydown", handleEscape, true);
				window.addEventListener("resize", updateMenuPosition);
				window.addEventListener("scroll", updateMenuPosition, true);
			} else {
				document.removeEventListener("pointerdown", handlePointerDown, true);
				document.removeEventListener("keydown", handleEscape, true);
				window.removeEventListener("resize", updateMenuPosition);
				window.removeEventListener("scroll", updateMenuPosition, true);
			}
		});
		require_vue.onBeforeUnmount(() => {
			document.removeEventListener("pointerdown", handlePointerDown, true);
			document.removeEventListener("keydown", handleEscape, true);
			window.removeEventListener("resize", updateMenuPosition);
			window.removeEventListener("scroll", updateMenuPosition, true);
		});
		return (_ctx, _cache) => {
			return require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_1$17, [require_vue.createBaseVNode("div", {
				ref_key: "triggerRef",
				ref: triggerRef,
				class: "comments-dropdown__trigger",
				onClick: handleTriggerClick
			}, [require_vue.renderSlot(_ctx.$slots, "default", {}, void 0, true)], 512), (require_vue.openBlock(), require_vue.createBlock(require_vue.Teleport, { to: "body" }, [isOpen.value ? (require_vue.openBlock(), require_vue.createElementBlock("div", {
				key: 0,
				ref_key: "menuRef",
				ref: menuRef,
				class: "comments-dropdown__menu",
				style: require_vue.normalizeStyle(menuStyle.value)
			}, [(require_vue.openBlock(true), require_vue.createElementBlock(require_vue.Fragment, null, require_vue.renderList(__props.options, (option) => {
				return require_vue.openBlock(), require_vue.createElementBlock("div", {
					key: option.key,
					class: require_vue.normalizeClass(["comments-dropdown__option", { disabled: option.disabled }]),
					onClick: ($event) => onOptionClick(option)
				}, [hasIcon(option) ? (require_vue.openBlock(), require_vue.createElementBlock("span", _hoisted_3$8, [option.iconString ? (require_vue.openBlock(), require_vue.createElementBlock("span", {
					key: 0,
					innerHTML: option.iconString
				}, null, 8, _hoisted_4$5)) : (require_vue.openBlock(), require_vue.createBlock(require_vue.unref(OptionIcon), {
					key: 1,
					option
				}, null, 8, ["option"]))])) : require_vue.createCommentVNode("", true), require_vue.createBaseVNode("span", _hoisted_5$3, require_vue.toDisplayString(option.label), 1)], 10, _hoisted_2$11);
			}), 128))], 4)) : require_vue.createCommentVNode("", true)]))]);
		};
	}
};
var CommentsDropdown_default = /* @__PURE__ */ require__plugin_vue_export_helper.__plugin_vue_export_helper_default(_sfc_main$19, [["__scopeId", "data-v-a70e0386"]]);
var _hoisted_1$16 = { class: "comment-option" };
var _hoisted_2$10 = ["innerHTML"];
var _hoisted_3$7 = { class: "option-state" };
var _hoisted_4$4 = ["innerHTML"];
var _sfc_main$18 = {
	__name: "InternalDropdown",
	props: {
		state: {
			type: String,
			required: false
		},
		isDisabled: {
			type: Boolean,
			default: false
		}
	},
	emits: ["select"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const props = __props;
		const { uiFontFamily } = useUiFontFamily();
		const options = [{
			label: "Internal",
			key: "internal",
			iconString: superdocIcons.internal,
			backgroundColor: "#CDE6E6"
		}, {
			label: "External",
			key: "external",
			iconString: superdocIcons.external,
			backgroundColor: "#F5CFDA"
		}];
		const getState = require_vue.computed(() => {
			return options.find((o) => o.key === activeState.value)?.label;
		});
		const getStyle = require_vue.computed(() => {
			if (!props.state) return {};
			const activeOption = options.find((o) => o.key === activeState.value);
			if (!activeOption) return {};
			const style = { backgroundColor: activeOption.backgroundColor };
			if (props.isDisabled) {
				style.opacity = .5;
				style.cursor = "default";
			}
			return style;
		});
		const handleSelect = (key, suppressEmit = false) => {
			activeState.value = key;
			activeIcon.value = options.find((o) => o.key === key)?.iconString;
			if (suppressEmit) return;
			emit("select", key);
		};
		const activeState = require_vue.ref(props.state);
		const activeIcon = require_vue.ref(null);
		require_vue.watch(() => props.state, (newVal) => {
			handleSelect(newVal);
		});
		require_vue.onMounted(() => {
			handleSelect(props.state, true);
		});
		return (_ctx, _cache) => {
			return require_vue.openBlock(), require_vue.createElementBlock("div", {
				class: "internal-dropdown",
				style: require_vue.normalizeStyle(getStyle.value)
			}, [require_vue.createVNode(CommentsDropdown_default, {
				options,
				onSelect: _cache[0] || (_cache[0] = ($event) => handleSelect($event)),
				disabled: __props.isDisabled,
				"content-style": { fontFamily: require_vue.unref(uiFontFamily) }
			}, {
				default: require_vue.withCtx(() => [require_vue.createBaseVNode("div", _hoisted_1$16, [
					require_vue.createBaseVNode("div", {
						class: "active-icon",
						innerHTML: activeIcon.value
					}, null, 8, _hoisted_2$10),
					require_vue.createBaseVNode("div", _hoisted_3$7, require_vue.toDisplayString(getState.value), 1),
					require_vue.createBaseVNode("div", {
						class: "dropdown-caret",
						innerHTML: require_vue.unref(superdocIcons).caretDown
					}, null, 8, _hoisted_4$4)
				])]),
				_: 1
			}, 8, ["disabled", "content-style"])], 4);
		};
	}
};
var InternalDropdown_default = /* @__PURE__ */ require__plugin_vue_export_helper.__plugin_vue_export_helper_default(_sfc_main$18, [["__scopeId", "data-v-a611d7d6"]]);
function formatDate(timestamp) {
	const date = new Date(timestamp);
	const hours = date.getHours();
	const minutes = date.getMinutes();
	const meridiem = hours >= 12 ? "PM" : "AM";
	const formattedHours = hours % 12 || 12;
	const month = [
		"Jan",
		"Feb",
		"Mar",
		"Apr",
		"May",
		"Jun",
		"Jul",
		"Aug",
		"Sep",
		"Oct",
		"Nov",
		"Dec"
	][date.getMonth()];
	const day = date.getDate();
	return `${`${formattedHours}:${minutes.toString().padStart(2, "0")}${meridiem}`} ${month} ${day}`;
}
const PERMISSIONS = Object.freeze({
	RESOLVE_OWN: "RESOLVE_OWN",
	RESOLVE_OTHER: "RESOLVE_OTHER",
	REJECT_OWN: "REJECT_OWN",
	REJECT_OTHER: "REJECT_OTHER",
	COMMENTS_OVERFLOW_OWN: "COMMENTS_OVERFLOW",
	COMMENTS_OVERFLOW_OTHER: "COMMENTS_OVERFLOW_OTHER",
	COMMENTS_DELETE_OWN: "COMMENTS_DELETE_OWN",
	COMMENTS_DELETE_OTHER: "COMMENTS_DELETE_OTHER",
	UPLOAD_VERSION: "UPLOAD_VERSION",
	VERSION_HISTORY: "VERSION_HISTORY"
});
var ROLES = Object.freeze({
	EDITOR: "editor",
	SUGGESTER: "suggester",
	VIEWER: "viewer"
});
var PERMISSION_MATRIX = Object.freeze({
	[PERMISSIONS.RESOLVE_OWN]: {
		internal: [ROLES.EDITOR],
		external: [ROLES.EDITOR]
	},
	[PERMISSIONS.RESOLVE_OTHER]: {
		internal: [ROLES.EDITOR],
		external: [ROLES.EDITOR]
	},
	[PERMISSIONS.REJECT_OWN]: {
		internal: [ROLES.EDITOR, ROLES.SUGGESTER],
		external: [ROLES.EDITOR, ROLES.SUGGESTER]
	},
	[PERMISSIONS.REJECT_OTHER]: {
		internal: [ROLES.EDITOR],
		external: [ROLES.EDITOR]
	},
	[PERMISSIONS.COMMENTS_OVERFLOW_OWN]: {
		internal: [ROLES.EDITOR, ROLES.SUGGESTER],
		external: [ROLES.EDITOR, ROLES.SUGGESTER]
	},
	[PERMISSIONS.COMMENTS_OVERFLOW_OTHER]: {
		internal: [ROLES.EDITOR],
		external: [ROLES.EDITOR]
	},
	[PERMISSIONS.COMMENTS_DELETE_OWN]: {
		internal: [ROLES.EDITOR, ROLES.SUGGESTER],
		external: [ROLES.EDITOR, ROLES.SUGGESTER]
	},
	[PERMISSIONS.COMMENTS_DELETE_OTHER]: {
		internal: [ROLES.EDITOR],
		external: [ROLES.EDITOR]
	},
	[PERMISSIONS.UPLOAD_VERSION]: {
		internal: [ROLES.EDITOR],
		external: []
	},
	[PERMISSIONS.VERSION_HISTORY]: {
		internal: [ROLES.EDITOR],
		external: []
	}
});
var pickResolver = (context = {}) => {
	if (typeof context.permissionResolver === "function") return context.permissionResolver;
	if (context.superdoc?.config?.modules?.comments?.permissionResolver) {
		const resolver = context.superdoc.config.modules.comments.permissionResolver;
		if (typeof resolver === "function") return resolver;
	}
	if (typeof context.superdoc?.config?.permissionResolver === "function") return context.superdoc.config.permissionResolver;
	return null;
};
var defaultDecisionFor = (permission, role, isInternal) => {
	const internalExternal = isInternal ? "internal" : "external";
	return PERMISSION_MATRIX[permission]?.[internalExternal]?.includes(role) ?? false;
};
const isAllowed = (permission, role, isInternal, context = {}) => {
	const defaultDecision = defaultDecisionFor(permission, role, isInternal);
	const resolver = pickResolver(context);
	if (typeof resolver !== "function") return defaultDecision;
	const decision = resolver({
		permission,
		role,
		isInternal,
		defaultDecision,
		comment: context.comment ?? null,
		currentUser: context.currentUser ?? context.superdoc?.config?.user ?? null,
		superdoc: context.superdoc ?? null,
		trackedChange: context.trackedChange ?? null
	});
	return typeof decision === "boolean" ? decision : defaultDecision;
};
var _hoisted_1$15 = { class: "user-container" };
var _hoisted_2$9 = ["src"];
var _hoisted_3$6 = {
	key: 1,
	class: "user-bg"
};
var _sfc_main$17 = {
	__name: "Avatar",
	props: { user: {
		type: Object,
		required: true
	} },
	setup(__props) {
		const getInitials = (name, email) => {
			if (!name && !email) return;
			if (name) {
				const parts = name.trim().split(/\s+/).filter((p) => /^[a-zA-Z]/.test(p));
				if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
				if (parts.length === 1) return parts[0][0].toUpperCase();
			}
			return email?.substring(0, 1)?.toUpperCase() || null;
		};
		return (_ctx, _cache) => {
			return require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_1$15, [__props.user.image ? (require_vue.openBlock(), require_vue.createElementBlock("img", {
				key: 0,
				class: "user-bg",
				src: __props.user.image.startsWith("http") ? __props.user.image : `data:image/png;base64,${__props.user.image}`
			}, null, 8, _hoisted_2$9)) : (require_vue.openBlock(), require_vue.createElementBlock("span", _hoisted_3$6, require_vue.toDisplayString(getInitials(__props.user.name, __props.user.email)), 1))]);
		};
	}
};
var Avatar_default = /* @__PURE__ */ require__plugin_vue_export_helper.__plugin_vue_export_helper_default(_sfc_main$17, [["__scopeId", "data-v-2ce85212"]]);
var _hoisted_1$14 = { class: "card-section comment-header" };
var _hoisted_2$8 = { class: "comment-header-left" };
var _hoisted_3$5 = { class: "user-info" };
var _hoisted_4$3 = { class: "user-name" };
var _hoisted_5$2 = {
	key: 0,
	class: "imported-tag"
};
var _hoisted_6$1 = {
	key: 0,
	class: "user-timestamp"
};
var _hoisted_7$1 = ["innerHTML"];
var _hoisted_8$1 = ["innerHTML"];
var _hoisted_9$1 = { class: "overflow-menu__icon" };
var _hoisted_10$1 = ["innerHTML"];
var _sfc_main$16 = {
	__name: "CommentHeader",
	props: {
		timestamp: {
			type: Number,
			required: false
		},
		config: {
			type: Object,
			required: true
		},
		comment: {
			type: Object,
			required: false
		},
		isPendingInput: {
			type: Boolean,
			required: false,
			default: false
		},
		isActive: {
			type: Boolean,
			default: false
		}
	},
	emits: [
		"resolve",
		"reject",
		"overflow-select"
	],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const commentsStore = useCommentsStore();
		const props = __props;
		const { proxy } = require_vue.getCurrentInstance();
		const role = proxy.$superdoc.config.role;
		const isInternal = proxy.$superdoc.config.isInternal;
		const isOwnComment = props.comment.creatorEmail === proxy.$superdoc.config.user.email;
		const { uiFontFamily } = useUiFontFamily();
		const OVERFLOW_OPTIONS = Object.freeze({
			edit: {
				label: "Edit",
				key: "edit"
			},
			delete: {
				label: "Delete",
				key: "delete"
			}
		});
		const generallyAllowed = require_vue.computed(() => {
			if (!props.comment) return false;
			if (props.comment.resolvedTime) return false;
			if (commentsStore.pendingComment) return false;
			if (props.isPendingInput) return false;
			return true;
		});
		const allowResolve = require_vue.computed(() => {
			if (!generallyAllowed.value) return false;
			if (props.comment.parentCommentId) return false;
			const context = {
				comment: props.comment,
				currentUser: proxy.$superdoc.config.user,
				superdoc: proxy.$superdoc
			};
			if (isOwnComment || props.comment.trackedChange) return isAllowed(PERMISSIONS.RESOLVE_OWN, role, isInternal, context);
			else return isAllowed(PERMISSIONS.RESOLVE_OTHER, role, isInternal, context);
		});
		const allowReject = require_vue.computed(() => {
			if (!generallyAllowed.value) return false;
			if (!props.comment.trackedChange) return false;
			const context = {
				comment: props.comment,
				currentUser: proxy.$superdoc.config.user,
				superdoc: proxy.$superdoc
			};
			if (isOwnComment || props.comment.trackedChange) return isAllowed(PERMISSIONS.REJECT_OWN, role, isInternal, context);
			else return isAllowed(PERMISSIONS.REJECT_OTHER, role, isInternal, context);
		});
		const allowOverflow = require_vue.computed(() => {
			if (!generallyAllowed.value) return false;
			if (props.comment.trackedChange) return false;
			if (props.isPendingInput) return false;
			if (getOverflowOptions.value.length === 0) return false;
			return true;
		});
		const getOverflowOptions = require_vue.computed(() => {
			if (!generallyAllowed.value) return false;
			const allowedOptions = [];
			const options = /* @__PURE__ */ new Set();
			if (props.comment.creatorEmail === proxy.$superdoc.config.user.email) options.add("edit");
			const isOwnComment$1 = props.comment.creatorEmail === proxy.$superdoc.config.user.email;
			const context = {
				comment: props.comment,
				currentUser: proxy.$superdoc.config.user,
				superdoc: proxy.$superdoc
			};
			if (isOwnComment$1 && isAllowed(PERMISSIONS.COMMENTS_DELETE_OWN, role, isInternal, context)) options.add("delete");
			else if (!isOwnComment$1 && isAllowed(PERMISSIONS.COMMENTS_DELETE_OTHER, role, isInternal, context)) options.add("delete");
			options.forEach((option) => allowedOptions.push(OVERFLOW_OPTIONS[option]));
			return allowedOptions;
		});
		const handleResolve = () => emit("resolve");
		const handleReject = () => emit("reject");
		const handleSelect = (value) => emit("overflow-select", value);
		const isImported = require_vue.computed(() => {
			return props.comment.origin != null || !!props.comment.importedAuthor?.name;
		});
		const getCurrentUser = require_vue.computed(() => {
			if (props.isPendingInput) return proxy.$superdoc.config.user;
			const user = props.comment.getCommentUser();
			if (user?.name) {
				const cleaned = user.name.replace(/\s*\(imported\)\s*/gi, "").trim();
				if (cleaned) return {
					...user,
					name: cleaned
				};
			}
			return user;
		});
		return (_ctx, _cache) => {
			return require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_1$14, [require_vue.createBaseVNode("div", _hoisted_2$8, [require_vue.createVNode(Avatar_default, {
				user: getCurrentUser.value,
				class: "avatar"
			}, null, 8, ["user"]), require_vue.createBaseVNode("div", _hoisted_3$5, [require_vue.createBaseVNode("div", _hoisted_4$3, [require_vue.createTextVNode(require_vue.toDisplayString(getCurrentUser.value.name), 1), isImported.value ? (require_vue.openBlock(), require_vue.createElementBlock("span", _hoisted_5$2, "IMPORTED")) : require_vue.createCommentVNode("", true)]), props.comment.createdTime ? (require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_6$1, require_vue.toDisplayString(require_vue.unref(formatDate)(props.comment.createdTime)), 1)) : require_vue.createCommentVNode("", true)])]), require_vue.createBaseVNode("div", { class: require_vue.normalizeClass(["overflow-menu", { "is-visible": props.isActive }]) }, [
				allowResolve.value ? (require_vue.openBlock(), require_vue.createElementBlock("div", {
					key: 0,
					class: "overflow-menu__icon",
					innerHTML: require_vue.unref(superdocIcons).markDone,
					onClick: require_vue.withModifiers(handleResolve, ["stop", "prevent"])
				}, null, 8, _hoisted_7$1)) : require_vue.createCommentVNode("", true),
				allowReject.value ? (require_vue.openBlock(), require_vue.createElementBlock("div", {
					key: 1,
					class: "overflow-menu__icon",
					innerHTML: require_vue.unref(superdocIcons).rejectChange,
					onClick: require_vue.withModifiers(handleReject, ["stop", "prevent"])
				}, null, 8, _hoisted_8$1)) : require_vue.createCommentVNode("", true),
				allowOverflow.value ? (require_vue.openBlock(), require_vue.createBlock(CommentsDropdown_default, {
					key: 2,
					options: getOverflowOptions.value,
					onSelect: handleSelect,
					"content-style": { fontFamily: require_vue.unref(uiFontFamily) }
				}, {
					default: require_vue.withCtx(() => [require_vue.createBaseVNode("div", _hoisted_9$1, [require_vue.createBaseVNode("div", {
						class: "overflow-icon",
						innerHTML: require_vue.unref(superdocIcons).overflow
					}, null, 8, _hoisted_10$1)])]),
					_: 1
				}, 8, ["options", "content-style"])) : require_vue.createCommentVNode("", true)
			], 2)]);
		};
	}
};
var CommentHeader_default = /* @__PURE__ */ require__plugin_vue_export_helper.__plugin_vue_export_helper_default(_sfc_main$16, [["__scopeId", "data-v-a6522b0f"]]);
var _hoisted_1$13 = { class: "input-section" };
var _sfc_main$15 = {
	__name: "CommentInput",
	props: {
		users: {
			type: Array,
			required: false,
			default: () => []
		},
		config: {
			type: Object,
			required: true
		},
		isFocused: {
			type: Boolean,
			default: false
		},
		includeHeader: {
			type: Boolean,
			default: true
		},
		comment: {
			type: Object,
			required: false
		}
	},
	emits: ["focus"],
	setup(__props, { expose: __expose, emit: __emit }) {
		const emit = __emit;
		useSuperdocStore();
		const { currentCommentText } = storeToRefs(useCommentsStore());
		const inputRef = require_vue.ref(null);
		const handleFocusChange = (focused) => emit("focus", focused);
		const focus = () => {
			inputRef.value?.focus?.();
		};
		__expose({ focus });
		return (_ctx, _cache) => {
			return require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_1$13, [__props.includeHeader ? (require_vue.openBlock(), require_vue.createBlock(CommentHeader_default, {
				key: 0,
				config: __props.config,
				comment: __props.comment,
				"is-pending-input": true
			}, null, 8, ["config", "comment"])) : require_vue.createCommentVNode("", true), require_vue.createBaseVNode("div", { class: require_vue.normalizeClass(["comment-entry", { "sd-input-active": __props.isFocused }]) }, [require_vue.createVNode(require_vue.unref(require_src.SuperInput_default), {
				ref_key: "inputRef",
				ref: inputRef,
				class: "superdoc-field",
				placeholder: "Add a comment",
				modelValue: require_vue.unref(currentCommentText),
				"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => require_vue.isRef(currentCommentText) ? currentCommentText.value = $event : null),
				users: __props.users,
				onFocus: _cache[1] || (_cache[1] = ($event) => handleFocusChange(true)),
				onBlur: _cache[2] || (_cache[2] = ($event) => handleFocusChange(false))
			}, null, 8, ["modelValue", "users"])], 2)]);
		};
	}
};
var CommentInput_default = /* @__PURE__ */ require__plugin_vue_export_helper.__plugin_vue_export_helper_default(_sfc_main$15, [["__scopeId", "data-v-86c47c52"]]);
var _hoisted_1$12 = {
	key: 0,
	class: "existing-internal-input"
};
var _hoisted_2$7 = { class: "new-comment-input-wrapper" };
var _hoisted_3$4 = { class: "reply-actions" };
var _hoisted_4$2 = ["disabled"];
var _hoisted_5$1 = {
	key: 0,
	class: "resolved-badge"
};
var _hoisted_6 = ["innerHTML"];
var _hoisted_7 = {
	key: 1,
	class: "existing-internal-input"
};
var _hoisted_8 = {
	key: 0,
	class: "card-section comment-body"
};
var _hoisted_9 = { key: 0 };
var _hoisted_10 = { class: "tracked-change-text" };
var _hoisted_11 = { key: 1 };
var _hoisted_12 = { class: "tracked-change-text is-deleted" };
var _hoisted_13 = { class: "tracked-change-text is-inserted" };
var _hoisted_14 = { key: 2 };
var _hoisted_15 = { class: "tracked-change-text is-deleted" };
var _hoisted_16 = { key: 3 };
var _hoisted_17 = { class: "tracked-change-text is-inserted" };
var _hoisted_18 = {
	key: 1,
	class: "card-section comment-body"
};
var _hoisted_19 = ["innerHTML"];
var _hoisted_20 = {
	key: 1,
	class: "comment"
};
var _hoisted_21 = {
	key: 2,
	class: "comment-editing"
};
var _hoisted_22 = { class: "comment-footer" };
var _hoisted_23 = ["onClick"];
var _hoisted_24 = ["onClick"];
var _hoisted_25 = { class: "collapsed-avatars" };
var _hoisted_26 = {
	key: 3,
	class: "comment-separator"
};
var _hoisted_27 = {
	key: 1,
	class: "reply-expanded"
};
var _hoisted_28 = { class: "reply-input-wrapper" };
var _hoisted_29 = { class: "reply-actions" };
var _hoisted_30 = ["disabled"];
var _sfc_main$14 = {
	__name: "CommentDialog",
	props: {
		comment: {
			type: Object,
			required: true
		},
		autoFocus: {
			type: Boolean,
			default: false
		},
		parent: {
			type: Object,
			required: false
		}
	},
	emits: [
		"click-outside",
		"ready",
		"dialog-exit",
		"resize"
	],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const props = __props;
		const { proxy } = require_vue.getCurrentInstance();
		const superdocStore = useSuperdocStore();
		const commentsStore = useCommentsStore();
		const { addComment, cancelComment, deleteComment, removePendingComment } = commentsStore;
		const { suppressInternalExternal, getConfig, activeComment, floatingCommentsOffset, pendingComment, currentCommentText, isDebugging, editingCommentId, editorCommentPositions, isCommentHighlighted } = storeToRefs(commentsStore);
		const isInternal = require_vue.ref(true);
		const commentInput = require_vue.ref(null);
		const editCommentInputs = require_vue.ref(/* @__PURE__ */ new Map());
		const setEditCommentInputRef = (commentId) => (el) => {
			if (!commentId) return;
			if (el) {
				editCommentInputs.value.set(commentId, el);
				if (editingCommentId.value === commentId) require_vue.nextTick(() => {
					focusEditInput(commentId);
				});
			} else editCommentInputs.value.delete(commentId);
		};
		const focusEditInput = (commentId) => {
			editCommentInputs.value.get(commentId)?.focus?.();
		};
		const commentDialogElement = require_vue.ref(null);
		const isActiveComment = require_vue.computed(() => activeComment.value === props.comment.commentId);
		const resolvedBadgeLabel = require_vue.computed(() => {
			if (!props.comment.resolvedTime) return null;
			return props.comment.trackedChange ? "Accepted" : "Resolved";
		});
		const isPendingNewComment = require_vue.computed(() => {
			return pendingComment.value && pendingComment.value.commentId === props.comment.commentId;
		});
		require_vue.computed(() => {
			return !getConfig.readOnly && isActiveComment.value && !props.comment.resolvedTime && editingCommentId.value !== props.comment.commentId;
		});
		const showSeparator = require_vue.computed(() => (index) => {
			const visible = visibleComments.value;
			if (showInputSection.value && index === visible.length - 1) return true;
			return visible.length > 1 && index !== visible.length - 1;
		});
		const showInputSection = require_vue.computed(() => {
			return !getConfig.readOnly && isActiveComment.value && !props.comment.resolvedTime && editingCommentId.value !== props.comment.commentId;
		});
		const isReplying = require_vue.ref(false);
		const startReply = () => {
			isReplying.value = true;
			require_vue.nextTick(() => {
				commentInput.value?.focus?.();
				emit("resize");
			});
		};
		const isRangeThreadedComment = (comment) => {
			if (!comment) return false;
			return comment.threadingStyleOverride === "range-based" || comment.threadingMethod === "range-based" || comment.originalXmlStructure?.hasCommentsExtended === false;
		};
		const collectTrackedChangeThread = (parentComment, allComments) => {
			const trackedChangeId = parentComment.commentId;
			const threadIds = new Set([trackedChangeId]);
			const queue = [];
			allComments.forEach((comment) => {
				if (comment.commentId === trackedChangeId) return;
				const isDirectChild = comment.parentCommentId === trackedChangeId;
				const isRangeBasedTrackedChangeComment = comment.trackedChangeParentId === trackedChangeId && isRangeThreadedComment(comment);
				if (isDirectChild || isRangeBasedTrackedChangeComment) {
					threadIds.add(comment.commentId);
					queue.push(comment.commentId);
				}
			});
			for (let i = 0; i < queue.length; i += 1) {
				const parentId = queue[i];
				allComments.forEach((comment) => {
					if (comment.parentCommentId === parentId && !threadIds.has(comment.commentId)) {
						threadIds.add(comment.commentId);
						queue.push(comment.commentId);
					}
				});
			}
			return allComments.filter((comment) => threadIds.has(comment.commentId));
		};
		const comments = require_vue.computed(() => {
			const parentComment = props.comment;
			const allComments = commentsStore.commentsList;
			return (parentComment.trackedChange ? collectTrackedChangeThread(parentComment, allComments) : allComments.filter((comment) => {
				const isThreadedComment = comment.parentCommentId === parentComment.commentId;
				const isThisComment = comment.commentId === parentComment.commentId;
				return isThreadedComment || isThisComment;
			})).sort((a, b) => {
				if (a.commentId === parentComment.commentId) return -1;
				if (b.commentId === parentComment.commentId) return 1;
				return a.createdTime - b.createdTime;
			});
		});
		const textExpanded = require_vue.ref(false);
		const parentBodyRef = require_vue.ref(null);
		const isTextOverflowing = require_vue.ref(false);
		const shouldTruncate = require_vue.computed(() => !textExpanded.value);
		const toggleTruncation = () => {
			textExpanded.value = !textExpanded.value;
			require_vue.nextTick(() => emit("resize"));
		};
		const checkOverflow = () => {
			if (textExpanded.value) return;
			const el = parentBodyRef.value;
			if (!el) {
				isTextOverflowing.value = false;
				return;
			}
			isTextOverflowing.value = el.scrollHeight > el.clientHeight + 1;
		};
		require_vue.watch(parentBodyRef, () => {
			require_vue.nextTick(checkOverflow);
		});
		require_vue.watch(isActiveComment, (active) => {
			if (!active) {
				textExpanded.value = false;
				threadExpanded.value = false;
				isReplying.value = false;
				require_vue.nextTick(() => emit("resize"));
			}
		});
		const threadExpanded = require_vue.ref(false);
		const childComments = require_vue.computed(() => comments.value.slice(1));
		const shouldCollapseThread = require_vue.computed(() => {
			if (threadExpanded.value) return false;
			return childComments.value.length >= 2;
		});
		const visibleComments = require_vue.computed(() => {
			if (!shouldCollapseThread.value) return comments.value;
			return [comments.value[0], childComments.value[childComments.value.length - 1]].filter(Boolean);
		});
		const collapsedReplyCount = require_vue.computed(() => {
			if (!shouldCollapseThread.value) return 0;
			return childComments.value.length - 1;
		});
		const collapsedReplyAuthors = require_vue.computed(() => {
			if (!shouldCollapseThread.value) return [];
			const hidden = childComments.value.slice(0, -1);
			const seen = /* @__PURE__ */ new Set();
			return hidden.map((c) => typeof c.getCommentUser === "function" ? c.getCommentUser() : {
				name: c.creatorName,
				email: c.creatorEmail || c.email
			}).filter((u) => {
				if (!u) return false;
				const key = u.email || u.name;
				if (seen.has(key)) return false;
				seen.add(key);
				return true;
			}).slice(0, 3);
		});
		const expandThread = () => {
			threadExpanded.value = true;
			setFocus();
			require_vue.nextTick(() => emit("resize"));
		};
		const isInternalDropdownDisabled = require_vue.computed(() => {
			if (props.comment.resolvedTime) return true;
			return getConfig.value.readOnly;
		});
		const isEditingThisComment = require_vue.computed(() => (comment) => editingCommentId.value === comment.commentId);
		const shouldShowInternalExternal = require_vue.computed(() => {
			if (!proxy.$superdoc.config.isInternal) return false;
			return !suppressInternalExternal.value && !props.comment.trackedChange;
		});
		const hasTextContent = require_vue.computed(() => {
			return currentCommentText.value && currentCommentText.value !== "<p></p>";
		});
		const setFocus = () => {
			const editor = proxy.$superdoc.activeEditor;
			if (!props.comment.resolvedTime) {
				activeComment.value = props.comment.commentId;
				props.comment.setActive(proxy.$superdoc);
			}
			if (editor) {
				const cursorId = props.comment.resolvedTime ? props.comment.commentId : props.comment.importedId || props.comment.commentId;
				editor.commands?.setCursorById(cursorId);
			}
		};
		const handleClickOutside = (e) => {
			if ((e.target instanceof Element ? e.target : e.target?.parentElement)?.closest?.([
				".comments-dropdown__option-label",
				".superdoc-comment-highlight",
				".sd-editor-comment-highlight",
				".sd-editor-tracked-change-highlight",
				".track-insert",
				".track-insert-dec",
				".track-delete",
				".track-delete-dec",
				".track-format",
				".track-format-dec"
			].join(",")) || isCommentHighlighted.value) return;
			if (e.target.closest?.(".comments-dialog") && !commentDialogElement.value?.contains(e.target)) return;
			if (isPendingNewComment.value) {
				cancelComment(proxy.$superdoc);
				return;
			}
			if (activeComment.value === props.comment.commentId) {
				floatingCommentsOffset.value = 0;
				emit("dialog-exit");
			}
			activeComment.value = null;
			commentsStore.setActiveComment(proxy.$superdoc, activeComment.value);
			isCommentHighlighted.value = false;
		};
		const handleAddComment = () => {
			const options = {
				documentId: props.comment.fileId,
				isInternal: pendingComment.value ? pendingComment.value.isInternal : isInternal.value,
				parentCommentId: pendingComment.value ? null : props.comment.commentId
			};
			if (pendingComment.value) options.selection = pendingComment.value.selection.getValues();
			const comment = commentsStore.getPendingComment(options);
			addComment({
				superdoc: proxy.$superdoc,
				comment
			});
		};
		const handleReject = () => {
			const customHandler = proxy.$superdoc.config.onTrackedChangeBubbleReject;
			if (props.comment.trackedChange && typeof customHandler === "function") customHandler(props.comment, proxy.$superdoc.activeEditor);
			else if (props.comment.trackedChange) proxy.$superdoc.activeEditor.commands.rejectTrackedChangeById(props.comment.commentId);
			else commentsStore.deleteComment({
				superdoc: proxy.$superdoc,
				commentId: props.comment.commentId
			});
			if (props.comment.trackedChange) props.comment.resolveComment({
				email: superdocStore.user.email,
				name: superdocStore.user.name,
				superdoc: proxy.$superdoc
			});
			require_vue.nextTick(() => {
				commentsStore.lastUpdate = /* @__PURE__ */ new Date();
				activeComment.value = null;
				commentsStore.setActiveComment(proxy.$superdoc, activeComment.value);
			});
		};
		const handleResolve = () => {
			const customHandler = proxy.$superdoc.config.onTrackedChangeBubbleAccept;
			if (props.comment.trackedChange && typeof customHandler === "function") customHandler(props.comment, proxy.$superdoc.activeEditor);
			else if (props.comment.trackedChange) proxy.$superdoc.activeEditor.commands.acceptTrackedChangeById(props.comment.commentId);
			props.comment.resolveComment({
				email: superdocStore.user.email,
				name: superdocStore.user.name,
				superdoc: proxy.$superdoc
			});
			require_vue.nextTick(() => {
				commentsStore.lastUpdate = /* @__PURE__ */ new Date();
				activeComment.value = null;
				commentsStore.setActiveComment(proxy.$superdoc, activeComment.value);
			});
		};
		const handleOverflowSelect = (value, comment) => {
			switch (value) {
				case "edit":
					currentCommentText.value = comment?.commentText?.value ?? comment?.commentText ?? "";
					activeComment.value = comment.commentId;
					editingCommentId.value = comment.commentId;
					commentsStore.setActiveComment(proxy.$superdoc, activeComment.value);
					require_vue.nextTick(() => {
						focusEditInput(comment.commentId);
					});
					break;
				case "delete":
					deleteComment({
						superdoc: proxy.$superdoc,
						commentId: comment.commentId
					});
					break;
			}
		};
		const handleCommentUpdate = (comment) => {
			editingCommentId.value = null;
			comment.setText({
				text: currentCommentText.value,
				superdoc: proxy.$superdoc
			});
			removePendingComment(proxy.$superdoc);
		};
		const handleInternalExternalSelect = (value) => {
			const isPendingComment = !!pendingComment.value;
			const isInternal$1 = value.toLowerCase() === "internal";
			if (!isPendingComment) props.comment.setIsInternal({
				isInternal: isInternal$1,
				superdoc: proxy.$superdoc
			});
			else pendingComment.value.isInternal = isInternal$1;
		};
		const getSidebarCommentStyle = require_vue.computed(() => {
			const style = {};
			if (isActiveComment.value || isPendingNewComment.value) style.zIndex = 50;
			return style;
		});
		const getProcessedDate = (timestamp) => {
			return typeof timestamp === "string" ? new Date(timestamp).getTime() : timestamp;
		};
		const handleCancel = (comment) => {
			editingCommentId.value = null;
			cancelComment(proxy.$superdoc);
		};
		const usersFiltered = require_vue.computed(() => {
			const users = proxy.$superdoc.users;
			if (props.comment.isInternal === true) return users.filter((user) => user.access?.role === "internal");
			return users;
		});
		require_vue.onMounted(() => {
			if (props.autoFocus) require_vue.nextTick(() => setFocus());
			if (isPendingNewComment.value) require_vue.nextTick(() => {
				commentInput.value?.focus?.();
			});
			require_vue.nextTick(() => {
				emit("ready", {
					commentId: props.comment.importedId !== void 0 ? props.comment.importedId : props.comment.commentId,
					elementRef: commentDialogElement
				});
				checkOverflow();
			});
		});
		require_vue.watch(showInputSection, (isVisible) => {
			if (!isVisible) return;
			require_vue.nextTick(() => {
				commentInput.value?.focus?.();
			});
		}, { immediate: true });
		require_vue.watch(editingCommentId, (commentId) => {
			if (!commentId) return;
			const entry = comments.value.find((comment) => comment.commentId === commentId);
			if (!entry || entry.trackedChange) return;
			require_vue.nextTick(() => {
				focusEditInput(commentId);
			});
		});
		return (_ctx, _cache) => {
			const _directive_click_outside = require_vue.resolveDirective("click-outside");
			return require_vue.withDirectives((require_vue.openBlock(), require_vue.createElementBlock("div", {
				class: require_vue.normalizeClass(["comments-dialog", {
					"is-active": isActiveComment.value || isPendingNewComment.value,
					"is-resolved": props.comment.resolvedTime
				}]),
				onClick: require_vue.withModifiers(setFocus, ["stop", "prevent"]),
				style: require_vue.normalizeStyle(getSidebarCommentStyle.value),
				ref_key: "commentDialogElement",
				ref: commentDialogElement,
				role: "dialog"
			}, [isPendingNewComment.value ? (require_vue.openBlock(), require_vue.createElementBlock(require_vue.Fragment, { key: 0 }, [
				shouldShowInternalExternal.value ? (require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_1$12, [require_vue.createVNode(InternalDropdown_default, {
					onClick: _cache[0] || (_cache[0] = require_vue.withModifiers(() => {}, ["stop", "prevent"])),
					class: "internal-dropdown",
					"is-disabled": false,
					state: require_vue.unref(pendingComment).isInternal ? "internal" : "external",
					onSelect: handleInternalExternalSelect
				}, null, 8, ["state"])])) : require_vue.createCommentVNode("", true),
				require_vue.createVNode(CommentHeader_default, {
					config: require_vue.unref(getConfig),
					comment: props.comment,
					"is-pending-input": true
				}, null, 8, ["config", "comment"]),
				require_vue.createBaseVNode("div", _hoisted_2$7, [require_vue.createVNode(CommentInput_default, {
					ref_key: "commentInput",
					ref: commentInput,
					users: usersFiltered.value,
					config: require_vue.unref(getConfig),
					comment: props.comment,
					"include-header": false
				}, null, 8, [
					"users",
					"config",
					"comment"
				])]),
				require_vue.createBaseVNode("div", _hoisted_3$4, [require_vue.createBaseVNode("button", {
					class: "sd-button reply-btn-cancel",
					onClick: require_vue.withModifiers(handleCancel, ["stop", "prevent"])
				}, "Cancel"), require_vue.createBaseVNode("button", {
					class: require_vue.normalizeClass(["sd-button primary reply-btn-primary", { "is-disabled": !hasTextContent.value }]),
					onClick: require_vue.withModifiers(handleAddComment, ["stop", "prevent"]),
					disabled: !hasTextContent.value
				}, " Comment ", 10, _hoisted_4$2)])
			], 64)) : (require_vue.openBlock(), require_vue.createElementBlock(require_vue.Fragment, { key: 1 }, [
				resolvedBadgeLabel.value ? (require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_5$1, [require_vue.createBaseVNode("span", {
					class: "resolved-badge__icon",
					innerHTML: require_vue.unref(superdocIcons).markDone
				}, null, 8, _hoisted_6), require_vue.createTextVNode(" " + require_vue.toDisplayString(resolvedBadgeLabel.value), 1)])) : require_vue.createCommentVNode("", true),
				shouldShowInternalExternal.value ? (require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_7, [require_vue.createVNode(InternalDropdown_default, {
					onClick: _cache[1] || (_cache[1] = require_vue.withModifiers(() => {}, ["stop", "prevent"])),
					class: "internal-dropdown",
					"is-disabled": isInternalDropdownDisabled.value,
					state: __props.comment.isInternal ? "internal" : "external",
					onSelect: handleInternalExternalSelect
				}, null, 8, ["is-disabled", "state"])])) : require_vue.createCommentVNode("", true),
				(require_vue.openBlock(true), require_vue.createElementBlock(require_vue.Fragment, null, require_vue.renderList(visibleComments.value, (comment, index) => {
					return require_vue.openBlock(), require_vue.createElementBlock("div", {
						key: comment.commentId,
						class: "conversation-item"
					}, [
						require_vue.createVNode(CommentHeader_default, {
							config: require_vue.unref(getConfig),
							timestamp: getProcessedDate(comment.createdTime),
							comment,
							"is-active": isActiveComment.value,
							onResolve: handleResolve,
							onReject: handleReject,
							onOverflowSelect: ($event) => handleOverflowSelect($event, comment)
						}, null, 8, [
							"config",
							"timestamp",
							"comment",
							"is-active",
							"onOverflowSelect"
						]),
						comment.trackedChange ? (require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_8, [
							require_vue.createBaseVNode("div", {
								class: require_vue.normalizeClass(["tracked-change", { "is-truncated": shouldTruncate.value && index === 0 }]),
								ref_for: true,
								ref: index === 0 ? (el) => parentBodyRef.value = el : void 0
							}, [comment.trackedChangeType === "trackFormat" ? (require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_9, [_cache[2] || (_cache[2] = require_vue.createBaseVNode("span", { class: "change-type" }, "Format: ", -1)), require_vue.createBaseVNode("span", _hoisted_10, require_vue.toDisplayString(comment.trackedChangeText), 1)])) : comment.trackedChangeType === "both" ? (require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_11, [
								_cache[3] || (_cache[3] = require_vue.createBaseVNode("span", { class: "change-type" }, "Replaced ", -1)),
								require_vue.createBaseVNode("span", _hoisted_12, "\"" + require_vue.toDisplayString(comment.deletedText) + "\"", 1),
								_cache[4] || (_cache[4] = require_vue.createBaseVNode("span", { class: "change-type" }, " with ", -1)),
								require_vue.createBaseVNode("span", _hoisted_13, "\"" + require_vue.toDisplayString(comment.trackedChangeText) + "\"", 1)
							])) : comment.deletedText ? (require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_14, [_cache[5] || (_cache[5] = require_vue.createBaseVNode("span", { class: "change-type" }, "Deleted ", -1)), require_vue.createBaseVNode("span", _hoisted_15, "\"" + require_vue.toDisplayString(comment.deletedText) + "\"", 1)])) : comment.trackedChangeText ? (require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_16, [_cache[6] || (_cache[6] = require_vue.createBaseVNode("span", { class: "change-type" }, "Added ", -1)), require_vue.createBaseVNode("span", _hoisted_17, "\"" + require_vue.toDisplayString(comment.trackedChangeText) + "\"", 1)])) : require_vue.createCommentVNode("", true)], 2),
							shouldTruncate.value && isTextOverflowing.value && index === 0 ? (require_vue.openBlock(), require_vue.createElementBlock("div", {
								key: 0,
								class: "show-more-toggle",
								onClick: require_vue.withModifiers(toggleTruncation, ["stop", "prevent"])
							}, " Show more ")) : require_vue.createCommentVNode("", true),
							textExpanded.value && isTextOverflowing.value && index === 0 ? (require_vue.openBlock(), require_vue.createElementBlock("div", {
								key: 1,
								class: "show-more-toggle",
								onClick: require_vue.withModifiers(toggleTruncation, ["stop", "prevent"])
							}, " Show less ")) : require_vue.createCommentVNode("", true)
						])) : require_vue.createCommentVNode("", true),
						!comment.trackedChange ? (require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_18, [
							!require_vue.unref(isDebugging) && !isEditingThisComment.value(comment) ? (require_vue.openBlock(), require_vue.createElementBlock("div", {
								key: 0,
								class: require_vue.normalizeClass(["comment", { "is-truncated": shouldTruncate.value && index === 0 }]),
								ref_for: true,
								ref: index === 0 ? (el) => parentBodyRef.value = el : void 0,
								innerHTML: comment.commentText
							}, null, 10, _hoisted_19)) : require_vue.unref(isDebugging) && !isEditingThisComment.value(comment) ? (require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_20, require_vue.toDisplayString(require_vue.unref(editorCommentPositions)[comment.importedId !== void 0 ? comment.importedId : comment.commentId]?.bounds), 1)) : (require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_21, [require_vue.createVNode(CommentInput_default, {
								ref_for: true,
								ref: setEditCommentInputRef(comment.commentId),
								users: usersFiltered.value,
								config: require_vue.unref(getConfig),
								"include-header": false,
								comment
							}, null, 8, [
								"users",
								"config",
								"comment"
							]), require_vue.createBaseVNode("div", _hoisted_22, [require_vue.createBaseVNode("button", {
								class: "sd-button",
								onClick: require_vue.withModifiers(($event) => handleCancel(comment), ["stop", "prevent"])
							}, "Cancel", 8, _hoisted_23), require_vue.createBaseVNode("button", {
								class: "sd-button primary",
								onClick: require_vue.withModifiers(($event) => handleCommentUpdate(comment), ["stop", "prevent"])
							}, "Update", 8, _hoisted_24)])])),
							shouldTruncate.value && isTextOverflowing.value && index === 0 && !isEditingThisComment.value(comment) ? (require_vue.openBlock(), require_vue.createElementBlock("div", {
								key: 3,
								class: "show-more-toggle",
								onClick: require_vue.withModifiers(toggleTruncation, ["stop", "prevent"])
							}, " Show more ")) : require_vue.createCommentVNode("", true),
							textExpanded.value && isTextOverflowing.value && index === 0 && !isEditingThisComment.value(comment) ? (require_vue.openBlock(), require_vue.createElementBlock("div", {
								key: 4,
								class: "show-more-toggle",
								onClick: require_vue.withModifiers(toggleTruncation, ["stop", "prevent"])
							}, " Show less ")) : require_vue.createCommentVNode("", true)
						])) : require_vue.createCommentVNode("", true),
						shouldCollapseThread.value && index === 0 ? (require_vue.openBlock(), require_vue.createElementBlock(require_vue.Fragment, { key: 2 }, [_cache[7] || (_cache[7] = require_vue.createBaseVNode("div", { class: "comment-separator" }, null, -1)), require_vue.createBaseVNode("div", {
							class: "collapsed-replies",
							onClick: require_vue.withModifiers(expandThread, ["stop", "prevent"])
						}, [require_vue.createBaseVNode("div", _hoisted_25, [(require_vue.openBlock(true), require_vue.createElementBlock(require_vue.Fragment, null, require_vue.renderList(collapsedReplyAuthors.value, (author) => {
							return require_vue.openBlock(), require_vue.createBlock(Avatar_default, {
								key: author.email || author.name,
								user: author,
								class: "mini-avatar"
							}, null, 8, ["user"]);
						}), 128))]), require_vue.createBaseVNode("span", null, require_vue.toDisplayString(collapsedReplyCount.value) + " more " + require_vue.toDisplayString(collapsedReplyCount.value === 1 ? "reply" : "replies"), 1)])], 64)) : require_vue.createCommentVNode("", true),
						showSeparator.value(index) ? (require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_26)) : require_vue.createCommentVNode("", true)
					]);
				}), 128)),
				showInputSection.value && !require_vue.unref(getConfig).readOnly ? (require_vue.openBlock(), require_vue.createElementBlock(require_vue.Fragment, { key: 2 }, [!isReplying.value ? (require_vue.openBlock(), require_vue.createElementBlock("div", {
					key: 0,
					class: "reply-pill",
					onClick: require_vue.withModifiers(startReply, ["stop", "prevent"])
				}, "Reply or add others with @")) : (require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_27, [require_vue.createBaseVNode("div", _hoisted_28, [require_vue.createVNode(CommentInput_default, {
					ref_key: "commentInput",
					ref: commentInput,
					users: usersFiltered.value,
					config: require_vue.unref(getConfig),
					comment: props.comment,
					"include-header": false
				}, null, 8, [
					"users",
					"config",
					"comment"
				])]), require_vue.createBaseVNode("div", _hoisted_29, [require_vue.createBaseVNode("button", {
					class: "sd-button reply-btn-cancel",
					onClick: require_vue.withModifiers(handleCancel, ["stop", "prevent"])
				}, "Cancel"), require_vue.createBaseVNode("button", {
					class: require_vue.normalizeClass(["sd-button primary reply-btn-primary", { "is-disabled": !hasTextContent.value }]),
					onClick: require_vue.withModifiers(handleAddComment, ["stop", "prevent"]),
					disabled: !hasTextContent.value
				}, " Reply ", 10, _hoisted_30)])]))], 64)) : require_vue.createCommentVNode("", true)
			], 64))], 6)), [[_directive_click_outside, handleClickOutside]]);
		};
	}
};
var CommentDialog_default = /* @__PURE__ */ require__plugin_vue_export_helper.__plugin_vue_export_helper_default(_sfc_main$14, [["__scopeId", "data-v-6ace99f3"]]);
var _hoisted_1$11 = { class: "comments-list" };
var _hoisted_2$6 = { key: 0 };
var _hoisted_3$3 = { class: "comment-item" };
var _hoisted_4$1 = { key: 1 };
var _hoisted_5 = { class: "comment-item" };
var _sfc_main$13 = {
	__name: "commentsList",
	props: {
		showMainComments: {
			type: Boolean,
			default: true
		},
		showResolvedComments: {
			type: Boolean,
			default: true
		}
	},
	setup(__props) {
		const props = __props;
		useSuperdocStore();
		const commentsStore = useCommentsStore();
		const { COMMENT_EVENTS } = commentsStore;
		const { commentsList, getGroupedComments, isCommentsListVisible } = storeToRefs(commentsStore);
		const { proxy } = require_vue.getCurrentInstance();
		const shouldShowResolvedComments = require_vue.computed(() => {
			return props.showResolvedComments && getGroupedComments.value?.resolvedComments?.length > 0;
		});
		require_vue.onMounted(() => {
			isCommentsListVisible.value = true;
		});
		require_vue.onBeforeUnmount(() => {
			isCommentsListVisible.value = false;
		});
		return (_ctx, _cache) => {
			return require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_1$11, [__props.showMainComments ? (require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_2$6, [(require_vue.openBlock(true), require_vue.createElementBlock(require_vue.Fragment, null, require_vue.renderList(require_vue.unref(getGroupedComments).parentComments, (comment) => {
				return require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_3$3, [require_vue.createVNode(CommentDialog_default, { comment }, null, 8, ["comment"])]);
			}), 256))])) : require_vue.createCommentVNode("", true), shouldShowResolvedComments.value ? (require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_4$1, [_cache[0] || (_cache[0] = require_vue.createBaseVNode("div", { class: "comment-title" }, "Resolved", -1)), (require_vue.openBlock(true), require_vue.createElementBlock(require_vue.Fragment, null, require_vue.renderList(require_vue.unref(getGroupedComments).resolvedComments, (comment) => {
				return require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_5, [require_vue.createVNode(CommentDialog_default, { comment }, null, 8, ["comment"])]);
			}), 256))])) : require_vue.createCommentVNode("", true)]);
		};
	}
};
var commentsList_default = /* @__PURE__ */ require__plugin_vue_export_helper.__plugin_vue_export_helper_default(_sfc_main$13, [["__scopeId", "data-v-12d3e3dd"]]);
var SuperComments = class extends require_eventemitter3.eventemitter3_default {
	constructor(options, superdoc) {
		super();
		this.config = {
			comments: [],
			element: null,
			commentsStore: null
		};
		this.config = {
			...this.config,
			...options
		};
		this.element = this.config.element;
		this.app = null;
		this.superdoc = superdoc;
		this.open();
	}
	createVueApp() {
		this.app = require_vue.createApp(commentsList_default);
		this.app.directive("click-outside", require_src.v_click_outside_default);
		this.app.config.globalProperties.$superdoc = this.superdoc;
		if (!this.element && this.config.selector) this.element = document.getElementById(this.config.selector);
		this.container = this.app.mount(this.element);
	}
	close() {
		if (this.app) {
			this.app.unmount();
			this.app = null;
			this.container = null;
			this.element = null;
		}
	}
	open() {
		if (!this.app) this.createVueApp();
	}
};
var _hoisted_1$10 = {
	class: "comments-container",
	id: "commentsContainer"
};
var _hoisted_2$5 = { class: "comments-layer" };
var _hoisted_3$2 = ["onClick", "data-id"];
var _sfc_main$12 = {
	__name: "CommentsLayer",
	props: {
		user: {
			type: Object,
			required: true
		},
		parent: {
			type: Object,
			required: true
		}
	},
	emits: ["highlight-click"],
	setup(__props, { expose: __expose, emit: __emit }) {
		const superdocStore = useSuperdocStore();
		const commentsStore = useCommentsStore();
		const { COMMENT_EVENTS } = commentsStore;
		const { documentsWithConverations, activeComment, floatingCommentsOffset, getGroupedComments } = storeToRefs(commentsStore);
		const { documents, activeZoom } = storeToRefs(superdocStore);
		const { proxy } = require_vue.getCurrentInstance();
		const emit = __emit;
		const props = __props;
		const addCommentEntry = (selection) => {
			const params = {
				creatorEmail: props.user.email,
				creatorName: props.user.name,
				documentId: selection.documentId,
				selection,
				isFocused: true
			};
			const bounds = selection.selectionBounds;
			if (bounds.top > bounds.bottom) {
				const temp = bounds.top;
				bounds.top = bounds.bottom;
				bounds.bottom = temp;
			}
			if (bounds.left > bounds.right) {
				const temp = bounds.left;
				bounds.left = bounds.right;
				bounds.right = temp;
			}
			selection.selectionBounds = bounds;
			const matchedDocument = documents.value.find((c) => c.id === selection.documentId);
			const newConvo = useComment(params);
			activeComment.value = newConvo.commentId;
			matchedDocument.conversations.push(newConvo);
			proxy.$superdoc.emit("comments-update", {
				type: COMMENT_EVENTS.NEW,
				comment: newConvo.getValues()
			});
		};
		const getStyle = (conversation) => {
			const { selection, commentId } = conversation;
			selection.getContainerLocation(props.parent);
			const placement = conversation.selection.selectionBounds;
			const zoom = selection?.source === "pdf" ? (activeZoom.value ?? 100) / 100 : 1;
			const internalHighlightColor = "#078383";
			const externalHighlightColor = "#B1124B";
			let opacity = "33";
			activeComment.value === commentId && (opacity = "66");
			let fillColor = conversation.isInternal ? internalHighlightColor : externalHighlightColor;
			fillColor += opacity;
			return {
				position: "absolute",
				top: parseFloat(placement.top) * zoom + "px",
				left: placement.left * zoom + "px",
				width: (placement.right - placement.left) * zoom + "px",
				height: (placement.bottom - placement.top) * zoom + "px",
				backgroundColor: fillColor,
				pointerEvents: conversation.suppressClick ? "none" : "auto"
			};
		};
		const setFloatingCommentOffset = (conversation) => {
			floatingCommentsOffset.value = conversation.selection.selectionBounds.top;
		};
		const activateComment = (comment, e) => {
			comment.isFocused = true;
			activeComment.value = comment.commentId;
			comment.setActive(proxy.$superdoc);
			emit("highlight-click", comment);
		};
		const getCurrentComments = require_vue.computed(() => {
			return getGroupedComments.value?.parentComments.filter((c) => c.selection && c.selection.selectionBounds?.top).filter((c) => !c.resolvedTime).filter((c) => c.selection?.source !== "super-editor");
		});
		require_vue.watch(activeComment, (newVal) => {
			if (!newVal) return;
			document.querySelector(`[data-id="${newVal}"]`)?.scrollIntoView({
				behavior: "smooth",
				block: "center"
			});
		});
		__expose({
			addCommentEntry,
			activateComment,
			setFloatingCommentOffset
		});
		return (_ctx, _cache) => {
			return require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_1$10, [require_vue.createBaseVNode("div", _hoisted_2$5, [(require_vue.openBlock(true), require_vue.createElementBlock(require_vue.Fragment, null, require_vue.renderList(getCurrentComments.value, (conversation) => {
				return require_vue.openBlock(), require_vue.createElementBlock("div", {
					class: "sd-comment-anchor sd-highlight",
					onClick: require_vue.withModifiers(($event) => activateComment(conversation, $event), ["stop", "prevent"]),
					"data-id": conversation.commentId,
					style: require_vue.normalizeStyle(getStyle(conversation))
				}, null, 12, _hoisted_3$2);
			}), 256))])]);
		};
	}
};
var CommentsLayer_default = /* @__PURE__ */ require__plugin_vue_export_helper.__plugin_vue_export_helper_default(_sfc_main$12, [["__scopeId", "data-v-17ada808"]]);
var _hoisted_1$9 = { class: "sidebar-container" };
var _hoisted_2$4 = ["data-comment-id"];
var _heightsCache = {};
var _sfc_main$11 = {
	__name: "FloatingComments",
	props: {
		currentDocument: {
			type: Object,
			required: true
		},
		parent: {
			type: Object,
			required: true
		}
	},
	setup(__props) {
		const ESTIMATED_HEIGHT = 110;
		const OBSERVER_MARGIN = 600;
		const resolveCollisions = (positions, activeIndex, gap) => {
			if (activeIndex >= 0) {
				positions[activeIndex].top = positions[activeIndex].anchorTop;
				let cursor = positions[activeIndex].top + positions[activeIndex].height + gap;
				for (let i = activeIndex + 1; i < positions.length; i++) {
					positions[i].top = Math.max(positions[i].anchorTop, cursor);
					cursor = positions[i].top + positions[i].height + gap;
				}
				cursor = positions[activeIndex].top - gap;
				for (let i = activeIndex - 1; i >= 0; i--) {
					const bottomEdge = cursor - positions[i].height;
					positions[i].top = Math.min(positions[i].anchorTop, bottomEdge);
					cursor = positions[i].top - gap;
				}
				const minTop = Math.min(...positions.map((p) => p.top));
				if (minTop < 0) {
					const shift = Math.abs(minTop);
					for (const p of positions) p.top += shift;
				}
			} else for (let i = 1; i < positions.length; i++) {
				const prev = positions[i - 1];
				const minTop = prev.top + prev.height + gap;
				if (positions[i].top < minTop) positions[i].top = minTop;
			}
		};
		const props = __props;
		const superdocStore = useSuperdocStore();
		const commentsStore = useCommentsStore();
		const { getCommentAliasIds, getCommentPositionKey, resolveCommentPositionEntry } = commentsStore;
		const { getFloatingComments, activeComment, editorCommentPositions, pendingComment } = storeToRefs(commentsStore);
		const { activeZoom } = storeToRefs(superdocStore);
		const floatingCommentsContainer = require_vue.ref(null);
		const commentsRenderKey = require_vue.ref(0);
		const resolveLayoutKey = (commentOrId, preferredId) => {
			const { key } = resolveCommentPositionEntry(commentOrId, preferredId);
			if (key) return key;
			return getCommentAliasIds(commentOrId)[0] ?? getCommentPositionKey(commentOrId);
		};
		const activeCommentKey = require_vue.computed(() => {
			if (!activeComment.value) return null;
			return resolveLayoutKey(activeComment.value);
		});
		const measuredHeights = require_vue.ref({ ..._heightsCache });
		const visibleIds = require_vue.ref(/* @__PURE__ */ new Set());
		const placeholderRefs = require_vue.ref({});
		let observer = null;
		const observedElements = /* @__PURE__ */ new Set();
		const getAnchorTop = (comment) => {
			const { entry: positionEntry } = resolveCommentPositionEntry(comment);
			if (props.currentDocument.type === "application/pdf") {
				const zoom = (activeZoom.value ?? 100) / 100;
				return Number(comment.selection?.selectionBounds?.top) * zoom;
			}
			return positionEntry?.bounds?.top;
		};
		const getPendingAnchorTop = () => {
			if (props.currentDocument.type === "application/pdf") {
				const zoom = (activeZoom.value ?? 100) / 100;
				const top = Number(pendingComment.value?.selection?.selectionBounds?.top);
				return isNaN(top) ? null : top * zoom;
			}
			return editorCommentPositions.value["pending"]?.bounds?.top ?? null;
		};
		const allPositions = require_vue.computed(() => {
			const comments = getFloatingComments.value;
			const hasPending = pendingComment.value && pendingComment.value.fileId === props.currentDocument.id;
			if (!comments.length && !hasPending) return [];
			const positions = [];
			for (const comment of comments) {
				const key = resolveLayoutKey(comment);
				const top = getAnchorTop(comment);
				if (!key || typeof top !== "number" || isNaN(top)) continue;
				positions.push({
					id: key,
					anchorTop: top,
					top,
					height: measuredHeights.value[key] || ESTIMATED_HEIGHT,
					commentRef: comment
				});
			}
			if (hasPending) {
				const pendingTop = getPendingAnchorTop();
				if (typeof pendingTop === "number" && !isNaN(pendingTop)) positions.push({
					id: "pending",
					anchorTop: pendingTop,
					top: pendingTop,
					height: measuredHeights.value["pending"] || ESTIMATED_HEIGHT,
					commentRef: pendingComment.value
				});
			}
			positions.sort((a, b) => a.anchorTop - b.anchorTop);
			const activeKey = hasPending ? "pending" : activeCommentKey.value;
			resolveCollisions(positions, activeKey ? positions.findIndex((p) => p.id === activeKey) : -1, 15);
			return positions;
		});
		const totalHeight = require_vue.computed(() => {
			if (!allPositions.value.length) return 0;
			let max = 0;
			for (const p of allPositions.value) {
				const bottom = p.top + p.height;
				if (bottom > max) max = bottom;
			}
			return max + 50;
		});
		const setupObserver = () => {
			if (observer) observer.disconnect();
			observer = new IntersectionObserver((entries) => {
				const newVisible = new Set(visibleIds.value);
				for (const entry of entries) {
					const id = entry.target.dataset.commentId;
					if (!id) continue;
					if (entry.isIntersecting) newVisible.add(id);
					else newVisible.delete(id);
				}
				visibleIds.value = newVisible;
			}, { rootMargin: `${OBSERVER_MARGIN}px 0px ${OBSERVER_MARGIN}px 0px` });
		};
		const observePlaceholders = () => {
			if (!observer) return;
			const currentElements = /* @__PURE__ */ new Set();
			for (const pos of allPositions.value) {
				const el = placeholderRefs.value[pos.id];
				if (!el) continue;
				currentElements.add(el);
				if (!observedElements.has(el)) {
					observer.observe(el);
					observedElements.add(el);
				}
			}
			for (const el of observedElements) if (!currentElements.has(el)) {
				observer.unobserve(el);
				observedElements.delete(el);
			}
		};
		const storeHeight = (key, height) => {
			if (height <= 0 || height === measuredHeights.value[key]) return;
			_heightsCache[key] = height;
			measuredHeights.value = {
				...measuredHeights.value,
				[key]: height
			};
		};
		const handleDialog = (dialog) => {
			if (!dialog) return;
			const { elementRef, commentId: rawId } = dialog;
			if (!elementRef) return;
			require_vue.nextTick(() => {
				const bounds = elementRef.value?.getBoundingClientRect();
				if (!bounds || bounds.height <= 0) return;
				const key = resolveLayoutKey(rawId, rawId);
				if (key) storeHeight(key, bounds.height);
			});
		};
		const handleResize = (comment) => {
			const key = resolveLayoutKey(comment);
			if (!key) return;
			require_vue.nextTick(() => {
				const el = placeholderRefs.value[key];
				if (!el) return;
				const dialog = el.querySelector(".comments-dialog");
				if (!dialog) return;
				storeHeight(key, dialog.getBoundingClientRect().height);
			});
		};
		const setPlaceholderRef = (id, el) => {
			if (el) {
				placeholderRefs.value[id] = el;
				if (observer && !observedElements.has(el)) {
					observer.observe(el);
					observedElements.add(el);
				}
			} else {
				const prev = placeholderRefs.value[id];
				if (prev && observer) {
					observer.unobserve(prev);
					observedElements.delete(prev);
				}
				delete placeholderRefs.value[id];
			}
		};
		let remeasureTimers = [];
		let scrollTimer = null;
		require_vue.watch(activeCommentKey, (newKey, oldKey) => {
			remeasureTimers.forEach(clearTimeout);
			remeasureTimers = [];
			const remeasure = () => {
				for (const key of [newKey, oldKey].filter(Boolean)) {
					const el = placeholderRefs.value[key];
					if (!el) continue;
					const dialog = el.querySelector(".comments-dialog");
					if (!dialog) continue;
					storeHeight(key, dialog.getBoundingClientRect().height);
				}
			};
			require_vue.nextTick(() => {
				remeasureTimers.push(setTimeout(remeasure, 50));
				remeasureTimers.push(setTimeout(remeasure, 350));
			});
		});
		require_vue.watch(activeComment, () => {
			if (scrollTimer) clearTimeout(scrollTimer);
			if (!activeComment.value) return;
			const comment = commentsStore.getComment(activeComment.value);
			if (!comment) return;
			const key = resolveLayoutKey(comment);
			if (!key) return;
			require_vue.nextTick(() => {
				scrollTimer = setTimeout(() => {
					const el = placeholderRefs.value[key];
					if (!el) return;
					const rect = el.getBoundingClientRect();
					const margin = 80;
					const availableHeight = window.innerHeight - 2 * margin;
					if (!(rect.height > availableHeight ? rect.top >= margin : rect.top >= margin && rect.bottom <= window.innerHeight - margin)) el.scrollIntoView({
						behavior: "smooth",
						block: "nearest"
					});
				}, 400);
			});
		});
		require_vue.watch(activeZoom, () => {
			if (props.currentDocument.type === "application/pdf") {
				for (const k in _heightsCache) delete _heightsCache[k];
				measuredHeights.value = {};
				commentsRenderKey.value += 1;
			}
		});
		let prevPositionIds = /* @__PURE__ */ new Set();
		require_vue.watch(allPositions, (positions) => {
			const currentIds = new Set(positions.map((p) => p.id));
			const newVisible = new Set(visibleIds.value);
			let visibilityChanged = false;
			let nearbyTop = -Infinity;
			let nearbyBottom = Infinity;
			const container = floatingCommentsContainer.value;
			if (container) {
				const rect = container.getBoundingClientRect();
				nearbyTop = -rect.top - OBSERVER_MARGIN;
				nearbyBottom = -rect.top + window.innerHeight + OBSERVER_MARGIN;
			}
			const positionById = new Map(positions.map((p) => [p.id, p]));
			for (const id of currentIds) if (!newVisible.has(id)) {
				const pos = positionById.get(id);
				if (!pos || pos.top >= nearbyTop && pos.top <= nearbyBottom) {
					newVisible.add(id);
					visibilityChanged = true;
				}
			}
			for (const id of newVisible) if (!currentIds.has(id)) {
				newVisible.delete(id);
				visibilityChanged = true;
			}
			if (visibilityChanged) visibleIds.value = newVisible;
			for (const id of prevPositionIds) if (!currentIds.has(id)) delete _heightsCache[id];
			if (prevPositionIds.size !== currentIds.size || [...prevPositionIds].some((id) => !currentIds.has(id))) {
				const cleaned = {};
				for (const id of currentIds) if (_heightsCache[id]) cleaned[id] = _heightsCache[id];
				measuredHeights.value = cleaned;
				require_vue.nextTick(() => {
					for (const pos of positions) {
						const el = placeholderRefs.value[pos.id];
						if (!el) continue;
						const dialog = el.querySelector(".comments-dialog");
						if (!dialog) continue;
						storeHeight(pos.id, dialog.getBoundingClientRect().height);
					}
				});
			}
			prevPositionIds = currentIds;
			require_vue.nextTick(observePlaceholders);
		});
		require_vue.onMounted(() => {
			setupObserver();
			require_vue.nextTick(observePlaceholders);
		});
		require_vue.onBeforeUnmount(() => {
			if (observer) {
				observer.disconnect();
				observer = null;
				observedElements.clear();
			}
		});
		return (_ctx, _cache) => {
			return require_vue.openBlock(), require_vue.createElementBlock("div", {
				class: "section-wrapper",
				ref_key: "floatingCommentsContainer",
				ref: floatingCommentsContainer,
				style: require_vue.normalizeStyle({ minHeight: totalHeight.value + "px" })
			}, [require_vue.createBaseVNode("div", _hoisted_1$9, [(require_vue.openBlock(true), require_vue.createElementBlock(require_vue.Fragment, null, require_vue.renderList(allPositions.value, (pos) => {
				return require_vue.openBlock(), require_vue.createElementBlock("div", {
					key: pos.id,
					ref_for: true,
					ref: (el) => setPlaceholderRef(pos.id, el),
					"data-comment-id": pos.id,
					style: require_vue.normalizeStyle({
						top: pos.top + "px",
						height: pos.height + "px"
					}),
					class: "comment-placeholder"
				}, [visibleIds.value.has(pos.id) || pos.id === activeCommentKey.value || pos.id === "pending" ? (require_vue.openBlock(), require_vue.createBlock(CommentDialog_default, {
					key: pos.id + commentsRenderKey.value,
					onReady: handleDialog,
					onResize: ($event) => handleResize(pos.commentRef),
					class: "floating-comment",
					parent: __props.parent,
					comment: pos.commentRef
				}, null, 8, [
					"onResize",
					"parent",
					"comment"
				])) : require_vue.createCommentVNode("", true)], 12, _hoisted_2$4);
			}), 128))])], 4);
		};
	}
};
var FloatingComments_default = /* @__PURE__ */ require__plugin_vue_export_helper.__plugin_vue_export_helper_default(_sfc_main$11, [["__scopeId", "data-v-89ad339b"]]);
var _sfc_main$10 = {
	__name: "TextField",
	props: {
		field: {
			type: Object,
			required: true
		},
		isEditing: {
			type: Boolean,
			required: false,
			default: false
		},
		styleOverride: {
			type: Object,
			required: false,
			default: () => ({})
		}
	},
	setup(__props) {
		const props = __props;
		const getStyle = require_vue.computed(() => {
			const style = { ...props.styleOverride };
			if (!props.isEditing) return style;
			style.backgroundColor = "#FFF";
			return style;
		});
		return (_ctx, _cache) => {
			return require_vue.openBlock(), require_vue.createElementBlock("div", {
				class: "text-field",
				style: require_vue.normalizeStyle(getStyle.value)
			}, require_vue.toDisplayString(__props.field.value || __props.field.placeholder), 5);
		};
	}
};
var TextField_default = /* @__PURE__ */ require__plugin_vue_export_helper.__plugin_vue_export_helper_default(_sfc_main$10, [["__scopeId", "data-v-f3984d30"]]);
var _hoisted_1$8 = ["innerHTML"];
var _sfc_main$9 = {
	__name: "ParagraphField",
	props: {
		field: {
			type: Object,
			required: true
		},
		isEditing: {
			type: Boolean,
			required: false,
			default: false
		},
		styleOverride: {
			type: Object,
			required: false,
			default: () => ({})
		}
	},
	setup(__props) {
		const getStyle = require_vue.computed(() => {
			return { fontSize: "11pt" };
		});
		return (_ctx, _cache) => {
			return __props.field.value ? (require_vue.openBlock(), require_vue.createElementBlock("div", {
				key: 0,
				class: "paragraph-field",
				innerHTML: __props.field.value
			}, null, 8, _hoisted_1$8)) : (require_vue.openBlock(), require_vue.createElementBlock("span", {
				key: 1,
				style: require_vue.normalizeStyle(getStyle.value)
			}, require_vue.toDisplayString(__props.field.placeholder || __props.field.label), 5));
		};
	}
};
var ParagraphField_default = /* @__PURE__ */ require__plugin_vue_export_helper.__plugin_vue_export_helper_default(_sfc_main$9, [["__scopeId", "data-v-0e761221"]]);
var _hoisted_1$7 = ["src"];
var _hoisted_2$3 = { key: 1 };
var _sfc_main$8 = {
	__name: "ImageField",
	props: {
		field: {
			type: Object,
			required: true
		},
		isEditing: {
			type: Boolean,
			required: false,
			default: false
		},
		styleOverride: {
			type: Object,
			required: false,
			default: () => ({})
		},
		optionId: {
			type: String,
			required: true
		},
		noStyle: {
			type: Boolean,
			required: false,
			default: false
		}
	},
	setup(__props) {
		const props = __props;
		const getStyle = require_vue.computed(() => {
			return {
				maxHeight: props.styleOverride.coordinates?.minHeight,
				maxWidth: props.styleOverride.coordinates?.minWidth
			};
		});
		const imageValue = require_vue.computed(() => {
			if (props.field.valueGetter && typeof props.field.valueGetter === "function") return props.field.valueGetter({ annotationId: props.optionId });
			if (typeof props.field.value === "string") return props.field.value;
		});
		return (_ctx, _cache) => {
			return require_vue.openBlock(), require_vue.createElementBlock("div", {
				class: "image-field",
				style: require_vue.normalizeStyle(getStyle.value)
			}, [__props.field.value && imageValue.value ? (require_vue.openBlock(), require_vue.createElementBlock("img", {
				key: 0,
				src: imageValue.value,
				alt: "image",
				style: require_vue.normalizeStyle(getStyle.value)
			}, null, 12, _hoisted_1$7)) : !__props.noStyle ? (require_vue.openBlock(), require_vue.createElementBlock("span", _hoisted_2$3, require_vue.toDisplayString(__props.field.placeholder || __props.field.label), 1)) : require_vue.createCommentVNode("", true)], 4);
		};
	}
};
var ImageField_default = /* @__PURE__ */ require__plugin_vue_export_helper.__plugin_vue_export_helper_default(_sfc_main$8, [["__scopeId", "data-v-7dd69850"]]);
var _hoisted_1$6 = { class: "checkbox-container" };
var _hoisted_2$2 = {
	key: 0,
	class: "checkbox-editing-placeholder"
};
var _sfc_main$7 = {
	__name: "CheckboxField",
	props: {
		field: {
			type: Object,
			required: true
		},
		isEditing: {
			type: Boolean,
			required: false,
			default: false
		},
		optionId: {
			type: String,
			required: true
		},
		styleOverride: {
			type: Object,
			required: false,
			default: () => ({})
		}
	},
	setup(__props) {
		const props = __props;
		const getValue = require_vue.computed(() => {
			return props.field.options.find((o) => o.annotationId.includes(props.optionId))?.checked;
		});
		const getPreviewStyle = require_vue.computed(() => {
			const borderWidth = 2;
			const width = Number.parseFloat(props.styleOverride?.coordinates?.minWidth || 0) - borderWidth + "px";
			return {
				width,
				height: Number.parseFloat(props.styleOverride?.coordinates?.minHeight || 0) - borderWidth + "px",
				fontSize: parseFloat(width) + "pt"
			};
		});
		return (_ctx, _cache) => {
			return require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_1$6, [props.isEditing ? (require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_2$2)) : (require_vue.openBlock(), require_vue.createElementBlock("div", {
				key: 1,
				class: "checkbox-preview",
				style: require_vue.normalizeStyle(getPreviewStyle.value)
			}, require_vue.toDisplayString(getValue.value ? "x" : ""), 5))]);
		};
	}
};
var CheckboxField_default = /* @__PURE__ */ require__plugin_vue_export_helper.__plugin_vue_export_helper_default(_sfc_main$7, [["__scopeId", "data-v-99edeac0"]]);
var _hoisted_1$5 = { key: 0 };
var _sfc_main$6 = {
	__name: "SelectField",
	props: {
		field: {
			type: Object,
			required: true
		},
		fieldStyle: {
			type: Object,
			required: false,
			default: () => ({})
		},
		styleOverride: {
			type: Object,
			required: false,
			default: () => ({})
		}
	},
	setup(__props) {
		const props = __props;
		const getStyle = require_vue.computed(() => {
			if (!props.isEditing) return { ...props.styleOverride };
		});
		return (_ctx, _cache) => {
			return require_vue.openBlock(), require_vue.createElementBlock("div", {
				style: require_vue.normalizeStyle(getStyle.value),
				class: "select-container"
			}, [!props.isEditing ? (require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_1$5, require_vue.toDisplayString(__props.field.value || __props.field.placeholder), 1)) : require_vue.createCommentVNode("", true)], 4);
		};
	}
};
var SelectField_default = /* @__PURE__ */ require__plugin_vue_export_helper.__plugin_vue_export_helper_default(_sfc_main$6, [["__scopeId", "data-v-0274c800"]]);
const floor = (val, precision) => {
	const multiplier = 10 ** (precision || 0);
	return Math.floor(val * multiplier) / multiplier;
};
const useHrbrFieldsStore = defineStore("hrbr-fields", () => {
	const { documents } = storeToRefs(useSuperdocStore());
	const hrbrFieldsConfig = require_vue.reactive({ name: "hrbr-fields" });
	const fieldComponentsMap = Object.freeze({
		TEXTINPUT: require_vue.markRaw(TextField_default),
		HTMLINPUT: require_vue.markRaw(ParagraphField_default),
		SELECT: require_vue.markRaw(SelectField_default),
		CHECKBOXINPUT: require_vue.markRaw(CheckboxField_default),
		SIGNATUREINPUT: require_vue.markRaw(ImageField_default),
		IMAGEINPUT: require_vue.markRaw(ImageField_default)
	});
	const getField = (documentId, fieldId) => {
		const doc = documents.value.find((d) => d.id === documentId);
		if (!doc) return;
		const field = doc.fields.find((f) => f.id === fieldId);
		if (field) return field;
	};
	const getAnnotations = require_vue.computed(() => {
		const mappedAnnotations = [];
		documents.value.forEach((doc) => {
			const { id, annotations } = doc;
			const docContainer = doc.container;
			if (!docContainer) return;
			const bounds = docContainer.getBoundingClientRect();
			const pageBoundsMap = doc.pageContainers;
			if (!bounds || !pageBoundsMap) return;
			annotations.forEach((annotation) => {
				const { itemid: fieldId, page, nostyle } = annotation;
				let annotationId = annotation.pageannotation;
				if (annotation.itemfieldtype === "CHECKBOXINPUT") annotationId = annotation.annotationid;
				const { x1, y1, x2, y2 } = annotation;
				const coordinates = {
					x1,
					y1,
					x2,
					y2
				};
				const pageContainer = document.getElementById(`${id}-page-${page + 1}`);
				if (!pageContainer) return;
				const pageBounds = pageContainer.getBoundingClientRect();
				const pageInfo = doc.pageContainers.find((p) => p.page === page);
				const scale = pageBounds.height / pageInfo.containerBounds.originalHeight;
				const mappedCoordinates = _mapAnnotation(coordinates, scale, pageBounds.bottom - bounds.top, pageBounds.left - bounds.left);
				const annotationStyle = {
					fontSize: floor(annotation.original_font_size * scale, 2) + "pt",
					fontFamily: annotation.fontfamily || "Arial",
					originalFontSize: floor(annotation.original_font_size * scale, 2),
					coordinates: mappedCoordinates
				};
				const field = {
					documentId: id,
					fieldId,
					page,
					annotationId,
					originalAnnotationId: annotation.originalannotationid,
					coordinates: mappedCoordinates,
					style: annotationStyle,
					nostyle: nostyle ?? false
				};
				mappedAnnotations.push(field);
			});
		});
		return mappedAnnotations;
	});
	const _mapAnnotation = (coordinates, scale, pageBottom, boundsLeft) => {
		const { x1, y1, x2, y2 } = coordinates;
		const mappedX1 = x1 * scale;
		const mappedY1 = y1 * scale;
		const mappedX2 = x2 * scale;
		const mappedY2 = y2 * scale;
		return {
			top: `${pageBottom - mappedY2}px`,
			left: `${mappedX1 + boundsLeft}px`,
			minWidth: `${mappedX2 - mappedX1}px`,
			minHeight: `${mappedY2 - mappedY1}px`
		};
	};
	return {
		hrbrFieldsConfig,
		fieldComponentsMap,
		getAnnotations,
		getField
	};
});
var _hoisted_1$4 = { class: "main-container" };
var _sfc_main$5 = {
	__name: "HrbrFieldsLayer",
	props: { fields: {
		type: Object,
		required: true
	} },
	setup(__props) {
		const hrbrFieldsStore = useHrbrFieldsStore();
		const { getAnnotations } = storeToRefs(hrbrFieldsStore);
		const { fieldComponentsMap, getField } = hrbrFieldsStore;
		const getStyle = require_vue.computed(() => (entry) => {
			const { coordinates, field } = entry;
			if (["TEXTINPUT", "SELECT"].includes(field.fieldType)) coordinates.top = `${coordinates.top.split("px")[0] - 4}px`;
			if (["HTMLINPUT"].includes(field.fieldType)) coordinates.width = `${coordinates.minWidth.split("px")[0] / 1.3362445414847162}px`;
			return {
				position: "absolute",
				...coordinates,
				lineHeight: 1
			};
		});
		const getAnnotationWithField = require_vue.computed(() => {
			const annotationsWithFields = [];
			getAnnotations.value.forEach((annotation) => {
				const field = getField(annotation.documentId, annotation.fieldId);
				if (!field) return;
				annotationsWithFields.push({
					...annotation,
					field
				});
			});
			return annotationsWithFields;
		});
		return (_ctx, _cache) => {
			return require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_1$4, [(require_vue.openBlock(true), require_vue.createElementBlock(require_vue.Fragment, null, require_vue.renderList(getAnnotationWithField.value, (entry) => {
				return require_vue.openBlock(), require_vue.createElementBlock("div", {
					style: require_vue.normalizeStyle(getStyle.value(entry)),
					class: require_vue.normalizeClass(["field-container", { "field-container--no-style": entry.nostyle }])
				}, [(require_vue.openBlock(), require_vue.createBlock(require_vue.resolveDynamicComponent(require_vue.unref(fieldComponentsMap)[entry.field.fieldType]), {
					class: "field-component",
					field: entry.field,
					"style-override": entry.style,
					"option-id": entry.originalAnnotationId,
					"no-style": entry.nostyle,
					"is-editing": false
				}, null, 8, [
					"field",
					"style-override",
					"option-id",
					"no-style"
				]))], 6);
			}), 256))]);
		};
	}
};
var HrbrFieldsLayer_default = /* @__PURE__ */ require__plugin_vue_export_helper.__plugin_vue_export_helper_default(_sfc_main$5, [["__scopeId", "data-v-22e6ae02"]]);
var _hoisted_1$3 = ["data-page-index"];
var _sfc_main$4 = {
	__name: "WhiteboardPage",
	props: {
		whiteboard: {
			type: Object,
			required: true
		},
		page: {
			type: Object,
			required: true
		},
		pageSize: {
			type: Object,
			default: null
		},
		pageOffset: {
			type: Object,
			default: null
		},
		enabled: {
			type: Boolean,
			default: true
		}
	},
	setup(__props) {
		const props = __props;
		const containerRef = require_vue.ref(null);
		const mountPage = () => {
			const container = containerRef.value;
			if (!container || !props.page) return;
			props.page.mount(container);
			if (props.pageSize) props.page.resize(props.pageSize.width, props.pageSize.height);
		};
		const handleDrop = (event) => {
			if (!props.page || !event?.dataTransfer) return;
			if (!props.enabled || props.whiteboard.getTool() !== "select") return;
			event.preventDefault();
			event.stopPropagation();
			const container = containerRef.value;
			if (!container) return;
			const rect = container.getBoundingClientRect();
			const x = event.clientX - rect.left;
			const y = event.clientY - rect.top;
			const currentWidth = props.pageSize?.width;
			const originalWidth = props.pageSize?.originalWidth ?? currentWidth;
			const scale = Number.isFinite(currentWidth) && Number.isFinite(originalWidth) && originalWidth ? currentWidth / originalWidth : 1;
			if (handleStickerDrop(event, x, y, scale)) return;
			if (handleFileImageDrop(event, x, y, scale)) return;
			if (handleCommentDrop(event, x, y)) return;
			handlePlainTextDrop(event, x, y);
		};
		const handleStickerDrop = (event, x, y, scale) => {
			const stickerId = event.dataTransfer.getData("application/sticker");
			if (!stickerId) return false;
			const sticker = (props.whiteboard.getType("stickers") || []).find((item) => item.id === stickerId);
			if (!sticker?.src) return false;
			props.page.addImage({
				stickerId: sticker.id,
				x,
				y,
				src: sticker.src,
				width: Number.isFinite(sticker.width) ? sticker.width * scale : sticker.width,
				height: Number.isFinite(sticker.height) ? sticker.height * scale : sticker.height,
				type: "sticker"
			});
			return true;
		};
		const handleFileImageDrop = (event, x, y, scale) => {
			const imageFile = Array.from(event.dataTransfer.files || []).find((file) => file.type.startsWith("image/"));
			if (!imageFile) return false;
			const reader = new FileReader();
			reader.onload = () => {
				if (typeof reader.result !== "string") return;
				props.page.addImage({
					x,
					y,
					src: reader.result,
					type: "image"
				});
			};
			reader.readAsDataURL(imageFile);
			return true;
		};
		const handleCommentDrop = (event, x, y) => {
			const commentId = event.dataTransfer.getData("application/comment");
			if (!commentId) return false;
			const comment = (props.whiteboard.getType("comments") || []).find((item) => item.id === commentId);
			if (!comment?.text) return false;
			props.page.addText({
				x,
				y,
				content: comment.text
			});
			return true;
		};
		const handlePlainTextDrop = (event, x, y) => {
			const text = event.dataTransfer.getData("text/plain");
			if (!text) return false;
			props.page.addText({
				x,
				y,
				content: text
			});
			return true;
		};
		require_vue.watch(() => [
			props.page,
			props.pageSize?.width,
			props.pageSize?.height
		], () => {
			require_vue.nextTick(mountPage);
		});
		require_vue.onMounted(() => {
			mountPage();
		});
		require_vue.onBeforeUnmount(() => {
			props.page?.destroy();
		});
		return (_ctx, _cache) => {
			return require_vue.openBlock(), require_vue.createElementBlock("div", {
				ref_key: "containerRef",
				ref: containerRef,
				class: "whiteboard-page",
				"data-page-index": __props.page.pageIndex,
				onDragover: _cache[0] || (_cache[0] = require_vue.withModifiers(() => {}, ["prevent"])),
				onDrop: require_vue.withModifiers(handleDrop, ["prevent"]),
				style: require_vue.normalizeStyle({
					width: (__props.pageSize?.width ?? __props.page.size?.width) + "px",
					height: (__props.pageSize?.height ?? __props.page.size?.height) + "px",
					transform: `translate(${__props.pageOffset?.left ?? 0}px, ${__props.pageOffset?.top ?? 0}px)`
				})
			}, null, 44, _hoisted_1$3);
		};
	}
};
var WhiteboardPage_default = /* @__PURE__ */ require__plugin_vue_export_helper.__plugin_vue_export_helper_default(_sfc_main$4, [["__scopeId", "data-v-a340c563"]]);
var _sfc_main$3 = {
	__name: "WhiteboardLayer",
	props: {
		whiteboard: {
			type: Object,
			required: true
		},
		pages: {
			type: Array,
			default: () => []
		},
		pageSizes: {
			type: Object,
			default: () => ({})
		},
		pageOffsets: {
			type: Object,
			default: () => ({})
		},
		enabled: {
			type: Boolean,
			default: true
		},
		opacity: {
			type: Number,
			default: 1
		}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return require_vue.openBlock(), require_vue.createElementBlock("div", {
				class: "whiteboard-layer",
				"aria-hidden": "true",
				style: require_vue.normalizeStyle({
					opacity: __props.opacity,
					pointerEvents: __props.enabled ? "auto" : "none"
				})
			}, [(require_vue.openBlock(true), require_vue.createElementBlock(require_vue.Fragment, null, require_vue.renderList(__props.pages, (page) => {
				return require_vue.openBlock(), require_vue.createBlock(WhiteboardPage_default, {
					key: page.pageIndex,
					page,
					"page-size": __props.pageSizes?.[page.pageIndex],
					"page-offset": __props.pageOffsets?.[page.pageIndex],
					whiteboard: __props.whiteboard,
					enabled: __props.enabled
				}, null, 8, [
					"page",
					"page-size",
					"page-offset",
					"whiteboard",
					"enabled"
				]);
			}), 128))], 4);
		};
	}
};
var WhiteboardLayer_default = /* @__PURE__ */ require__plugin_vue_export_helper.__plugin_vue_export_helper_default(_sfc_main$3, [["__scopeId", "data-v-5cf8798c"]]);
const useWhiteboard = ({ proxy, layers, documents, modules }) => {
	const whiteboardModuleConfig = require_vue.computed(() => {
		const config = modules.value?.whiteboard ?? modules.whiteboard;
		if (config === false || config == null) return null;
		return config;
	});
	const whiteboard = proxy?.$superdoc?.whiteboard;
	const whiteboardPages = require_vue.shallowRef([]);
	const whiteboardPageSizes = require_vue.reactive({});
	const whiteboardPageOffsets = require_vue.reactive({});
	const whiteboardReady = require_vue.ref(false);
	const whiteboardReadyPages = require_vue.ref(0);
	const whiteboardTotalPages = require_vue.ref(0);
	const whiteboardOpacity = require_vue.ref(1);
	const whiteboardEnabled = require_vue.ref(whiteboardModuleConfig.value?.enabled ?? false);
	const checkWhiteboardReady = () => {
		if (whiteboardReady.value) return;
		whiteboardReadyPages.value += 1;
		const total = whiteboardTotalPages.value || whiteboardPages.value.length;
		if (total && whiteboardReadyPages.value >= total) {
			whiteboardReady.value = true;
			proxy?.$superdoc?.emit("whiteboard:ready", { whiteboard });
		}
	};
	const handleWhiteboardPageReady = (payload) => {
		if (!payload) return;
		const doc = documents.value?.[0];
		if (!doc) return;
		if (doc.type === "application/pdf") handleWhiteboardPDFPageReady(payload);
	};
	const handleWhiteboardPDFPageReady = (payload) => {
		const { pageIndex, width, height, originalWidth, originalHeight } = payload;
		const size = {
			width,
			height,
			originalWidth,
			originalHeight
		};
		whiteboard?.setPageSize(pageIndex, size);
		whiteboardPageSizes[pageIndex] = size;
		const existingPage = whiteboard?.getPage(pageIndex);
		if (existingPage) existingPage.setSize(size);
		if (whiteboard) {
			whiteboardPages.value = whiteboard.getPages().sort((a, b) => a.pageIndex - b.pageIndex).map((page) => require_vue.markRaw(page));
			whiteboardTotalPages.value = whiteboardPages.value.length;
		}
		require_vue.nextTick(() => {
			updateWhiteboardPageOffsets();
			checkWhiteboardReady();
		});
	};
	const handleWhiteboardChange = (data) => {
		proxy?.$superdoc?.emit("whiteboard:change", data);
	};
	const handleWhiteboardSetData = (pages) => {
		pages.forEach((page) => {
			const size = whiteboardPageSizes[page.pageIndex];
			if (size) page.setSize(size);
		});
		whiteboardPages.value = pages.map((page) => require_vue.markRaw(page));
		whiteboardTotalPages.value = whiteboardPages.value.length;
		require_vue.nextTick(() => updateWhiteboardPageOffsets());
	};
	const handleWhiteboardEnabled = (enabled) => {
		whiteboardEnabled.value = enabled;
		proxy?.$superdoc?.emit("whiteboard:enabled", enabled);
	};
	const handleWhiteboardOpacity = (opacity) => {
		whiteboardOpacity.value = opacity;
	};
	const handleWhiteboardTool = (tool) => {
		proxy?.$superdoc?.emit("whiteboard:tool", tool);
	};
	const updateWhiteboardPageSizes = () => {
		const doc = documents.value?.[0];
		if (!doc) return;
		if (doc.type === "application/pdf") updateWhiteboardPDFPageSizes({ doc });
	};
	const updateWhiteboardPDFPageSizes = ({ doc }) => {
		whiteboardPages.value.forEach((page) => {
			const pageId = `${doc.id}-page-${page.pageIndex + 1}`;
			const pageEl = document.querySelector(`[data-page-id="${pageId}"]`);
			if (!pageEl) return;
			const pageBounds = pageEl.getBoundingClientRect();
			const existingSize = whiteboardPageSizes[page.pageIndex] || {};
			const originalWidth = existingSize.originalWidth ?? page.size?.originalWidth ?? pageBounds.width;
			const originalHeight = existingSize.originalHeight ?? page.size?.originalHeight ?? pageBounds.height;
			const size = {
				width: pageBounds.width,
				height: pageBounds.height,
				originalWidth,
				originalHeight
			};
			whiteboardPageSizes[page.pageIndex] = size;
			page.setSize(size);
		});
	};
	const updateWhiteboardPageOffsets = () => {
		const layerBounds = layers.value?.getBoundingClientRect?.();
		if (!layerBounds) return;
		const doc = documents.value?.[0];
		if (!doc) return;
		if (doc.type === "application/pdf") updateWhiteboardPDFPageOffsets({
			doc,
			layerBounds
		});
	};
	const updateWhiteboardPDFPageOffsets = ({ doc, layerBounds }) => {
		whiteboardPages.value.forEach((page) => {
			const pageId = `${doc.id}-page-${page.pageIndex + 1}`;
			const pageEl = document.querySelector(`[data-page-id="${pageId}"]`);
			if (!pageEl) return;
			const pageBounds = pageEl.getBoundingClientRect();
			whiteboardPageOffsets[page.pageIndex] = {
				top: pageBounds.top - layerBounds.top,
				left: pageBounds.left - layerBounds.left
			};
		});
	};
	if (whiteboard) {
		whiteboard.on("change", handleWhiteboardChange);
		whiteboard.on("setData", handleWhiteboardSetData);
		whiteboard.on("enabled", handleWhiteboardEnabled);
		whiteboard.on("opacity", handleWhiteboardOpacity);
		whiteboard.on("tool", handleWhiteboardTool);
	}
	require_vue.onBeforeUnmount(() => {
		if (!whiteboard) return;
		whiteboard.off("change", handleWhiteboardChange);
		whiteboard.off("setData", handleWhiteboardSetData);
		whiteboard.off("opacity", handleWhiteboardOpacity);
		whiteboard.off("enabled", handleWhiteboardEnabled);
		whiteboard.off("tool", handleWhiteboardTool);
	});
	return {
		whiteboard,
		whiteboardModuleConfig,
		whiteboardPages,
		whiteboardPageSizes,
		whiteboardPageOffsets,
		whiteboardEnabled,
		whiteboardOpacity,
		whiteboardReady,
		handleWhiteboardPageReady,
		updateWhiteboardPageSizes,
		updateWhiteboardPageOffsets
	};
};
var _hoisted_1$2 = { class: "superdoc-html-viewer" };
var _hoisted_2$1 = { class: "superdoc-html-viewer__document" };
var _hoisted_3$1 = ["innerHTML"];
var _sfc_main$2 = {
	__name: "HtmlViewer",
	props: {
		fileSource: {
			type: [File, Blob],
			required: true
		},
		documentId: {
			type: String,
			required: true
		}
	},
	emits: ["ready", "selection-change"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const documentContent = require_vue.ref("");
		const emit = __emit;
		const handleSelectionChange = () => {
			const selection = window.getSelection();
			console.debug("selection from html viewer", selection);
			emit("selection-change", selection);
		};
		const getDocumentHtml = (fileSource) => {
			return new Promise((resolve, reject) => {
				const reader = new FileReader();
				reader.onload = (e) => {
					const htmlString = e.target.result;
					resolve(htmlString);
				};
				reader.onerror = (e) => reject(e);
				reader.readAsText(fileSource);
			});
		};
		const initViewer = async () => {
			try {
				documentContent.value = await getDocumentHtml(props.fileSource);
				emit("ready", props.documentId);
			} catch (error) {
				emit("error", error);
				console.error("Error loading document", error);
			}
		};
		require_vue.onMounted(() => {
			initViewer();
		});
		return (_ctx, _cache) => {
			return require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_1$2, [require_vue.createBaseVNode("div", _hoisted_2$1, [require_vue.createBaseVNode("div", {
				class: "superdoc-html-viewer__content",
				innerHTML: documentContent.value,
				onMouseup: handleSelectionChange
			}, null, 40, _hoisted_3$1)])]);
		};
	}
};
var HtmlViewer_default = /* @__PURE__ */ require__plugin_vue_export_helper.__plugin_vue_export_helper_default(_sfc_main$2, [["__scopeId", "data-v-67a3a55d"]]);
var _hoisted_1$1 = {
	class: "ai-highlight-container",
	id: "aiHighlightContainer"
};
var _sfc_main$1 = {
	__name: "AiLayer",
	props: { editor: {
		type: Object,
		required: false,
		default: null
	} },
	setup(__props, { expose: __expose }) {
		const props = __props;
		const superdocStore = useSuperdocStore();
		const highlightLayer = require_vue.ref(null);
		const getStyle = () => {
			const placement = superdocStore.activeSelection.selectionBounds;
			return {
				position: "absolute",
				top: parseFloat(placement.top) + "px",
				left: placement.left + "px",
				width: placement.right - placement.left + "px",
				height: placement.bottom - placement.top + "px",
				backgroundColor: "#6366f133",
				pointerEvents: "none"
			};
		};
		const addAiHighlight = () => {
			if (props.editor && !props.editor.isDestroyed) props.editor.commands.insertAiMark();
			else if (highlightLayer.value && !highlightLayer.value.hasChildNodes()) {
				const highlightDiv = document.createElement("div");
				highlightDiv.className = "ai-highlight-anchor sd-highlight";
				Object.assign(highlightDiv.style, getStyle());
				highlightLayer.value.appendChild(highlightDiv);
			}
		};
		const updateAiHighlight = () => {
			if (props.editor && !props.editor.isDestroyed) props.editor.commands.updateAiHighlightStyle("sd-ai-highlight-pulse");
			else if (highlightLayer.value) {
				const highlights = highlightLayer.value.querySelectorAll(".ai-highlight-anchor");
				Array.from(highlights).forEach((highlight) => {
					highlight.classList.add("sd-ai-highlight-pulse");
				});
			}
		};
		const removeAiHighlight = () => {
			if (props.editor && !props.editor.isDestroyed) props.editor.commands.removeAiMark();
			if (highlightLayer.value) highlightLayer.value.innerHTML = "";
		};
		__expose({
			addAiHighlight,
			removeAiHighlight,
			updateAiHighlight
		});
		return (_ctx, _cache) => {
			return require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_1$1, [require_vue.createBaseVNode("div", {
				class: "ai-highlight-layer",
				ref_key: "highlightLayer",
				ref: highlightLayer
			}, null, 512)]);
		};
	}
};
var AiLayer_default = /* @__PURE__ */ require__plugin_vue_export_helper.__plugin_vue_export_helper_default(_sfc_main$1, [["__scopeId", "data-v-4bdcbda8"]]);
function useSelectedText(editorRef) {
	return { selectedText: require_vue.computed(() => {
		const editor = editorRef.value;
		if (!editor || !editor.state) return "";
		return editor.state.doc.textBetween(editor.state.selection.from, editor.state.selection.to, " ");
	}) };
}
function useAi({ activeEditorRef }) {
	const showAiLayer = require_vue.ref(false);
	const showAiWriter = require_vue.ref(false);
	const aiWriterPosition = require_vue.reactive({
		top: 0,
		left: 0
	});
	const aiLayer = require_vue.ref(null);
	const showAiWriterAtCursor = () => {
		const editor = activeEditorRef.value;
		if (!editor || editor.isDestroyed) {
			console.error("[useAi] Editor not available");
			return;
		}
		try {
			const { view } = editor;
			const { selection } = view.state;
			if (!selection.empty) editor.commands.insertAiMark();
			let coords;
			try {
				coords = view.coordsAtPos(selection.$head.pos);
			} catch {
				const domSelection = window.getSelection();
				if (domSelection.rangeCount > 0) {
					const rect = domSelection.getRangeAt(0).getBoundingClientRect();
					coords = {
						top: rect.top,
						left: rect.left
					};
				} else {
					const editorRect = view.dom.getBoundingClientRect();
					coords = {
						top: editorRect.top + 50,
						left: editorRect.left + 50
					};
				}
			}
			aiWriterPosition.top = coords.top + 30 + "px";
			aiWriterPosition.left = coords.left + "px";
			showAiWriter.value = true;
		} catch (error) {
			console.error("[useAi] Error displaying AIWriter:", error);
			try {
				const rect = activeEditorRef.value.view.dom.getBoundingClientRect();
				aiWriterPosition.top = rect.top + 100 + "px";
				aiWriterPosition.left = rect.left + 100 + "px";
				showAiWriter.value = true;
			} catch (e) {
				console.error("[useAi] Failed to get fallback position:", e);
			}
		}
	};
	const handleAiWriterClose = () => {
		showAiWriter.value = false;
	};
	const initAiLayer = (value = true) => {
		showAiLayer.value = value;
	};
	const handleAiToolClick = () => {
		const editor = activeEditorRef.value;
		if (!editor || editor.isDestroyed) {
			console.error("[useAi] Editor not available");
			return;
		}
		editor.commands.insertAiMark();
		showAiWriterAtCursor();
	};
	return {
		showAiLayer,
		showAiWriter,
		aiWriterPosition,
		aiLayer,
		initAiLayer,
		showAiWriterAtCursor,
		handleAiWriterClose,
		handleAiToolClick
	};
}
var isHighContrastMode = require_vue.ref(false);
function useHighContrastMode() {
	const setHighContrastMode = (value) => {
		isHighContrastMode.value = value;
	};
	return {
		isHighContrastMode,
		setHighContrastMode
	};
}
var _hoisted_1 = ["innerHTML"];
var _hoisted_2 = { class: "superdoc__document document" };
var _hoisted_3 = {
	key: 0,
	class: "superdoc__right-sidebar right-sidebar"
};
var _hoisted_4 = { class: "floating-comments" };
var _sfc_main = {
	__name: "SuperDoc",
	emits: ["selection-update"],
	setup(__props, { emit: __emit }) {
		const PdfViewer = require_vue.defineAsyncComponent(() => Promise.resolve().then(() => require("./chunks/PdfViewer-CsoxhTuu.cjs")));
		const superdocStore = useSuperdocStore();
		const commentsStore = useCommentsStore();
		const { documents, isReady, areDocumentsReady, selectionPosition, activeSelection, activeZoom } = storeToRefs(superdocStore);
		const { handlePageReady, modules, user, getDocument } = superdocStore;
		const { getConfig, documentsWithConverations, commentsList, pendingComment, activeComment, skipSelectionUpdate, commentsByDocument, isCommentsListVisible, isFloatingCommentsReady, generalCommentIds, getFloatingComments, hasSyncedCollaborationComments, editorCommentPositions, hasInitializedLocations, isCommentHighlighted } = storeToRefs(commentsStore);
		const { showAddComment, handleEditorLocationsUpdate, handleTrackedChangeUpdate, syncTrackedChangePositionsWithDocument, addComment, getComment, COMMENT_EVENTS } = commentsStore;
		const { proxy } = require_vue.getCurrentInstance();
		commentsStore.proxy = proxy;
		const { isHighContrastMode: isHighContrastMode$1 } = useHighContrastMode();
		const { uiFontFamily } = useUiFontFamily();
		const isViewingMode = () => proxy?.$superdoc?.config?.documentMode === "viewing";
		const isViewingCommentsVisible = require_vue.computed(() => isViewingMode() && proxy?.$superdoc?.config?.comments?.visible === true);
		const isViewingTrackChangesVisible = require_vue.computed(() => isViewingMode() && proxy?.$superdoc?.config?.trackChanges?.visible === true);
		const shouldRenderCommentsInViewing = require_vue.computed(() => {
			if (!isViewingMode()) return true;
			return isViewingCommentsVisible.value || isViewingTrackChangesVisible.value;
		});
		const commentsModuleConfig = require_vue.computed(() => {
			const config = modules.comments;
			if (config === false || config == null) return null;
			return config;
		});
		const superdocStyleVars = require_vue.computed(() => {
			const vars = { "--sd-ui-font-family": uiFontFamily.value };
			const commentsConfig = proxy.$superdoc.config.modules?.comments;
			if (!commentsConfig || commentsConfig === false) return vars;
			if (commentsConfig.highlightHoverColor) vars["--sd-comment-highlight-hover"] = commentsConfig.highlightHoverColor;
			const activeTrackChangeColors = {
				...commentsConfig.trackChangeHighlightColors || {},
				...commentsConfig.trackChangeActiveHighlightColors || {}
			};
			if (activeTrackChangeColors.insertBorder) vars["--sd-track-insert-border"] = activeTrackChangeColors.insertBorder;
			if (activeTrackChangeColors.insertBackground) vars["--sd-track-insert-bg"] = activeTrackChangeColors.insertBackground;
			if (activeTrackChangeColors.deleteBorder) vars["--sd-track-delete-border"] = activeTrackChangeColors.deleteBorder;
			if (activeTrackChangeColors.deleteBackground) vars["--sd-track-delete-bg"] = activeTrackChangeColors.deleteBackground;
			if (activeTrackChangeColors.formatBorder) vars["--sd-track-format-border"] = activeTrackChangeColors.formatBorder;
			return vars;
		});
		const layers = require_vue.ref(null);
		const pdfViewerRef = require_vue.ref(null);
		const commentsLayer = require_vue.ref(null);
		const toolsMenuPosition = require_vue.reactive({
			top: null,
			right: "-25px",
			zIndex: 101
		});
		const activeEditorRef = require_vue.computed(() => proxy.$superdoc.activeEditor);
		const { selectedText } = useSelectedText(activeEditorRef);
		const { showAiLayer, showAiWriter, aiWriterPosition, aiLayer, initAiLayer, showAiWriterAtCursor, handleAiWriterClose, handleAiToolClick } = useAi({ activeEditorRef });
		const hrbrFieldsLayer = require_vue.ref(null);
		const pdfConfig = proxy.$superdoc.config.modules?.pdf || {};
		const handleDocumentReady = (documentId, container) => {
			const doc = getDocument(documentId);
			doc.isReady = true;
			doc.container = container;
			if (areDocumentsReady.value) {
				if (!proxy.$superdoc.config.collaboration) isReady.value = true;
			}
			isFloatingCommentsReady.value = true;
			hasInitializedLocations.value = true;
			proxy.$superdoc.broadcastPdfDocumentReady();
		};
		const handleToolClick = (tool) => {
			const toolOptions = {
				comments: () => showAddComment(proxy.$superdoc),
				ai: () => handleAiToolClick()
			};
			if (tool in toolOptions) toolOptions[tool](activeSelection.value, selectionPosition.value);
			activeSelection.value = null;
			toolsMenuPosition.top = null;
		};
		const handleDocumentMouseDown = (e) => {
			if (pendingComment.value) return;
		};
		const handleHighlightClick = () => toolsMenuPosition.top = null;
		const onCommentsLoaded = ({ editor, comments, replacedFile }) => {
			if (editor.options.shouldLoadComments || replacedFile) require_vue.nextTick(() => {
				commentsStore.processLoadedDocxComments({
					superdoc: proxy.$superdoc,
					editor,
					comments,
					documentId: editor.options.documentId
				});
			});
		};
		const onEditorBeforeCreate = ({ editor }) => {
			proxy.$superdoc?.broadcastEditorBeforeCreate(editor);
		};
		const onEditorCreate = ({ editor }) => {
			const { documentId } = editor.options;
			getDocument(documentId).setEditor(editor);
			proxy.$superdoc.setActiveEditor(editor);
			proxy.$superdoc.broadcastEditorCreate(editor);
			initAiLayer(true);
		};
		const onEditorReady = ({ editor, presentationEditor }) => {
			if (!presentationEditor) return;
			const { documentId } = editor.options;
			const doc = getDocument(documentId);
			if (doc) doc.setPresentationEditor(presentationEditor);
			presentationEditor.setContextMenuDisabled?.(proxy.$superdoc.config.disableContextMenu);
			presentationEditor.on("commentPositions", ({ positions }) => {
				const commentsConfig = proxy.$superdoc.config.modules?.comments;
				if (!commentsConfig || commentsConfig === false) return;
				if (!shouldRenderCommentsInViewing.value) {
					commentsStore.clearEditorCommentPositions?.();
					return;
				}
				handleEditorLocationsUpdate(presentationEditor.getCommentBounds(positions, layers.value));
				if (!hasInitializedLocations.value) hasInitializedLocations.value = true;
			});
			presentationEditor.on("paginationUpdate", ({ layout }) => {
				const totalPages = layout.pages.length;
				proxy.$superdoc.emit("pagination-update", {
					totalPages,
					superdoc: proxy.$superdoc
				});
			});
		};
		const onEditorDestroy = () => {
			proxy.$superdoc.broadcastEditorDestroy();
		};
		const onEditorFocus = ({ editor }) => {
			proxy.$superdoc.setActiveEditor(editor);
		};
		const onEditorDocumentLocked = ({ editor, isLocked, lockedBy }) => {
			proxy.$superdoc.lockSuperdoc(isLocked, lockedBy);
		};
		const onEditorUpdate = ({ editor }) => {
			proxy.$superdoc.emit("editor-update", { editor });
		};
		let selectionUpdateRafId = null;
		const onEditorSelectionChange = ({ editor }) => {
			if (selectionUpdateRafId != null) {
				cancelAnimationFrame(selectionUpdateRafId);
				selectionUpdateRafId = null;
			}
			if (skipSelectionUpdate.value) {
				skipSelectionUpdate.value = false;
				if (isViewingMode()) resetSelection();
				return;
			}
			if (isViewingMode()) {
				resetSelection();
				return;
			}
			selectionUpdateRafId = requestAnimationFrame(() => {
				selectionUpdateRafId = null;
				if (isViewingMode()) {
					resetSelection();
					return;
				}
				processSelectionChange(editor);
			});
		};
		const processSelectionChange = (editor, transaction) => {
			const { documentId } = editor.options;
			const txnSelection = transaction?.selection;
			const stateSelection = editor.state?.selection ?? editor.view?.state?.selection;
			const selectionWithPositions = txnSelection?.$from && txnSelection?.$to && txnSelection || stateSelection || txnSelection;
			if (!selectionWithPositions) return;
			const { $from, $to } = selectionWithPositions;
			if (!$from || !$to) return;
			const docSize = editor.state?.doc?.content?.size ?? editor.view?.state?.doc?.content?.size ?? Number.POSITIVE_INFINITY;
			if ($from.pos > docSize || $to.pos > docSize) {
				updateSelection({
					x: null,
					y: null,
					x2: null,
					y2: null,
					source: "super-editor"
				});
				return;
			}
			if ($from.pos === $to.pos) updateSelection({
				x: null,
				y: null,
				x2: null,
				y2: null,
				source: "super-editor"
			});
			if (!layers.value) return;
			const presentation = require_src.PresentationEditor.getInstance(documentId);
			if (!presentation) {
				const { view: view$1 } = editor;
				const safeCoordsAtPos$1 = (pos) => {
					try {
						return view$1.coordsAtPos(pos);
					} catch (err) {
						console.warn("[superdoc] Ignoring selection coords error", err);
						return null;
					}
				};
				const fromCoords$1 = safeCoordsAtPos$1($from.pos);
				const toCoords$1 = safeCoordsAtPos$1($to.pos);
				if (!fromCoords$1 || !toCoords$1) return;
				const layerBounds$1 = layers.value.getBoundingClientRect();
				const top$1 = Math.max(96, fromCoords$1.top - layerBounds$1.top);
				const bottom$1 = toCoords$1.bottom - layerBounds$1.top;
				handleSelectionChange(useSelection({
					selectionBounds: {
						top: top$1,
						left: fromCoords$1.left,
						right: toCoords$1.left,
						bottom: bottom$1
					},
					page: 1,
					documentId,
					source: "super-editor"
				}));
				return;
			}
			const layoutRange = presentation.getSelectionBounds($from.pos, $to.pos, layers.value);
			if (layoutRange) {
				const { bounds, pageIndex } = layoutRange;
				updateSelection({
					startX: bounds.left,
					startY: bounds.top,
					x: bounds.right,
					y: bounds.bottom,
					source: "super-editor"
				});
				handleSelectionChange(useSelection({
					selectionBounds: { ...bounds },
					page: pageIndex + 1,
					documentId,
					source: "super-editor"
				}));
				return;
			}
			const { view } = editor;
			const safeCoordsAtPos = (pos) => {
				try {
					return view.coordsAtPos(pos);
				} catch (err) {
					console.warn("[superdoc] Ignoring selection coords error", err);
					return null;
				}
			};
			const fromCoords = safeCoordsAtPos($from.pos);
			const toCoords = safeCoordsAtPos($to.pos);
			if (!fromCoords || !toCoords) return;
			const layerBounds = layers.value.getBoundingClientRect();
			const top = Math.max(96, fromCoords.top - layerBounds.top);
			const bottom = toCoords.bottom - layerBounds.top;
			handleSelectionChange(useSelection({
				selectionBounds: {
					top,
					left: fromCoords.left,
					right: toCoords.left,
					bottom
				},
				page: 1,
				documentId,
				source: "super-editor"
			}));
		};
		const onEditorCollaborationReady = ({ editor }) => {
			proxy.$superdoc.emit("collaboration-ready", { editor });
			require_vue.nextTick(() => {
				isReady.value = true;
				const commentId = new URLSearchParams(window.location.search).get("commentId");
				if (commentId) scrollToComment(commentId);
			});
		};
		const onEditorContentError = ({ error, editor }) => {
			proxy.$superdoc.emit("content-error", {
				error,
				editor
			});
		};
		const onEditorException = ({ error, editor }) => {
			proxy.$superdoc.emit("exception", {
				error,
				editor
			});
		};
		const onEditorListdefinitionsChange = (params) => {
			proxy.$superdoc.emit("list-definitions-change", params);
		};
		const editorOptions = (doc) => {
			const onFontsResolvedFn = proxy.$superdoc.listeners?.("fonts-resolved")?.length > 0 ? proxy.$superdoc.listeners("fonts-resolved")[0] : null;
			const useLayoutEngine = proxy.$superdoc.config.useLayoutEngine !== false;
			const ydocFragment = doc.ydoc?.getXmlFragment?.("supereditor");
			const ydocParts = doc.ydoc?.getMap?.("parts");
			const legacyContent = (doc.ydoc?.getMap?.("meta"))?.has("docx");
			const ydocHasContent = ydocFragment && ydocFragment.length > 0 || ydocParts && ydocParts.size > 0 || legacyContent;
			const isNewFile = doc.isNewFile && !ydocHasContent;
			return {
				isDebug: proxy.$superdoc.config.isDebug || false,
				documentId: doc.id,
				user: proxy.$superdoc.user,
				users: proxy.$superdoc.users,
				colors: proxy.$superdoc.colors,
				role: proxy.$superdoc.config.role,
				html: doc.html,
				markdown: doc.markdown,
				documentMode: proxy.$superdoc.config.documentMode,
				rulers: doc.rulers,
				rulerContainer: proxy.$superdoc.config.rulerContainer,
				isInternal: proxy.$superdoc.config.isInternal,
				annotations: proxy.$superdoc.config.annotations,
				isCommentsEnabled: Boolean(commentsModuleConfig.value),
				isAiEnabled: proxy.$superdoc.config.modules?.ai,
				contextMenuConfig: (() => {
					if (proxy.$superdoc.config.modules?.slashMenu && !proxy.$superdoc.config.modules?.contextMenu) console.warn("[SuperDoc] modules.slashMenu is deprecated. Use modules.contextMenu instead.");
					return proxy.$superdoc.config.modules?.contextMenu ?? proxy.$superdoc.config.modules?.slashMenu;
				})(),
				slashMenuConfig: proxy.$superdoc.config.modules?.contextMenu ?? proxy.$superdoc.config.modules?.slashMenu,
				comments: {
					highlightColors: commentsModuleConfig.value?.highlightColors,
					highlightOpacity: commentsModuleConfig.value?.highlightOpacity
				},
				editorCtor: useLayoutEngine ? require_src.PresentationEditor : void 0,
				onBeforeCreate: onEditorBeforeCreate,
				onCreate: onEditorCreate,
				onDestroy: onEditorDestroy,
				onFocus: onEditorFocus,
				onDocumentLocked: onEditorDocumentLocked,
				onUpdate: onEditorUpdate,
				onSelectionUpdate: onEditorSelectionChange,
				onCollaborationReady: onEditorCollaborationReady,
				onContentError: onEditorContentError,
				onException: onEditorException,
				onCommentsLoaded,
				onCommentsUpdate: onEditorCommentsUpdate,
				onCommentLocationsUpdate: (payload) => onEditorCommentLocationsUpdate(doc, payload),
				onListDefinitionsChange: onEditorListdefinitionsChange,
				onFontsResolved: onFontsResolvedFn,
				onTransaction: onEditorTransaction,
				ydoc: doc.ydoc,
				collaborationProvider: doc.provider || null,
				isNewFile,
				handleImageUpload: proxy.$superdoc.config.handleImageUpload,
				externalExtensions: proxy.$superdoc.config.editorExtensions || [],
				suppressDefaultDocxStyles: proxy.$superdoc.config.suppressDefaultDocxStyles,
				disableContextMenu: proxy.$superdoc.config.disableContextMenu,
				jsonOverride: proxy.$superdoc.config.jsonOverride,
				viewOptions: proxy.$superdoc.config.viewOptions,
				linkPopoverResolver: proxy.$superdoc.config.modules?.links?.popoverResolver,
				layoutEngineOptions: useLayoutEngine ? {
					...proxy.$superdoc.config.layoutEngineOptions || {},
					debugLabel: proxy.$superdoc.config.layoutEngineOptions?.debugLabel ?? doc.name ?? doc.id,
					zoom: (activeZoom.value ?? 100) / 100,
					emitCommentPositionsInViewing: isViewingMode() && shouldRenderCommentsInViewing.value,
					enableCommentsInViewing: isViewingCommentsVisible.value
				} : void 0,
				permissionResolver: (payload = {}) => proxy.$superdoc.canPerformPermission({
					role: proxy.$superdoc.config.role,
					isInternal: proxy.$superdoc.config.isInternal,
					...payload
				}),
				licenseKey: proxy.$superdoc.config.licenseKey,
				telemetry: proxy.$superdoc.config.telemetry?.enabled ? {
					enabled: true,
					endpoint: proxy.$superdoc.config.telemetry?.endpoint,
					metadata: proxy.$superdoc.config.telemetry?.metadata,
					licenseKey: proxy.$superdoc.config.telemetry?.licenseKey
				} : null
			};
		};
		const onEditorCommentLocationsUpdate = (doc, { allCommentIds: activeThreadId, allCommentPositions } = {}) => {
			const commentsConfig = proxy.$superdoc.config.modules?.comments;
			if (!commentsConfig || commentsConfig === false) return;
			if (!shouldRenderCommentsInViewing.value) {
				commentsStore.clearEditorCommentPositions?.();
				return;
			}
			const presentation = require_src.PresentationEditor.getInstance(doc.id);
			if (!presentation) {
				handleEditorLocationsUpdate(allCommentPositions, activeThreadId);
				return;
			}
			handleEditorLocationsUpdate(presentation.getCommentBounds(allCommentPositions, layers.value), activeThreadId);
		};
		const onEditorCommentsUpdate = (params = {}) => {
			let { activeCommentId, type, comment: commentPayload } = params;
			if (COMMENT_EVENTS?.ADD && type === COMMENT_EVENTS.ADD && commentPayload) {
				if (!commentPayload.commentText && commentPayload.text) commentPayload.commentText = commentPayload.text;
				const currentUser = proxy.$superdoc?.user;
				if (currentUser) {
					if (!commentPayload.creatorName) commentPayload.creatorName = currentUser.name;
					if (!commentPayload.creatorEmail) commentPayload.creatorEmail = currentUser.email;
				}
				if (!commentPayload.createdTime) commentPayload.createdTime = Date.now();
				const primaryDocumentId = commentPayload.documentId || documents.value?.[0]?.id;
				if (!commentPayload.documentId && primaryDocumentId) commentPayload.documentId = primaryDocumentId;
				if (!commentPayload.fileId && primaryDocumentId) commentPayload.fileId = primaryDocumentId;
				const id = commentPayload.commentId || commentPayload.importedId;
				if (id && !getComment(id)) {
					const commentModel = useComment(commentPayload);
					addComment({
						superdoc: proxy.$superdoc,
						comment: commentModel,
						skipEditorUpdate: true
					});
				}
				if (!activeCommentId && id) activeCommentId = id;
			}
			if (type === "trackedChange") handleTrackedChangeUpdate({
				superdoc: proxy.$superdoc,
				params
			});
			require_vue.nextTick(() => {
				if (pendingComment.value) return;
				commentsStore.setActiveComment(proxy.$superdoc, activeCommentId);
				isCommentHighlighted.value = true;
				setTimeout(() => {
					isCommentHighlighted.value = false;
				}, 0);
			});
			if (typeof proxy.$superdoc.config.onCommentsUpdate === "function") proxy.$superdoc.config.onCommentsUpdate(params);
		};
		const onEditorTransaction = ({ editor, transaction, duration }) => {
			const inputType = transaction?.getMeta?.("inputType");
			if (inputType === "historyUndo" || inputType === "historyRedo") {
				const documentId = editor?.options?.documentId;
				syncTrackedChangePositionsWithDocument({
					documentId,
					editor
				});
			}
			if (typeof proxy.$superdoc.config.onTransaction === "function") proxy.$superdoc.config.onTransaction({
				editor,
				transaction,
				duration
			});
		};
		const isCommentsEnabled = require_vue.computed(() => Boolean(commentsModuleConfig.value));
		const showCommentsSidebar = require_vue.computed(() => {
			if (!shouldRenderCommentsInViewing.value) return false;
			return pendingComment.value || getFloatingComments.value?.length > 0 && isReady.value && layers.value && isCommentsEnabled.value && !isCommentsListVisible.value;
		});
		const showToolsFloatingMenu = require_vue.computed(() => {
			if (!isCommentsEnabled.value) return false;
			return selectionPosition.value && toolsMenuPosition.top && !getConfig.value?.readOnly;
		});
		require_vue.computed(() => {
			if (!isCommentsEnabled.value) return false;
			return !getConfig.value?.readOnly && selectionPosition.value;
		});
		require_vue.watch(showCommentsSidebar, (value) => {
			proxy.$superdoc.broadcastSidebarToggle(value);
		});
		const scrollToComment = (commentId) => {
			const commentsConfig = proxy.$superdoc.config?.modules?.comments;
			if (!commentsConfig || commentsConfig === false) return;
			const element = document.querySelector(`[data-thread-id=${commentId}]`);
			if (element) {
				element.scrollIntoView({
					behavior: "smooth",
					block: "start"
				});
				commentsStore.setActiveComment(proxy.$superdoc, commentId);
			}
		};
		require_vue.onMounted(() => {
			const config = commentsModuleConfig.value;
			if (config && !config.readOnly) document.addEventListener("mousedown", handleDocumentMouseDown);
		});
		require_vue.onBeforeUnmount(() => {
			document.removeEventListener("mousedown", handleDocumentMouseDown);
			if (selectionUpdateRafId != null) {
				cancelAnimationFrame(selectionUpdateRafId);
				selectionUpdateRafId = null;
			}
		});
		const selectionLayer = require_vue.ref(null);
		const isDragging = require_vue.ref(false);
		const getSelectionPosition = require_vue.computed(() => {
			if (!selectionPosition.value || selectionPosition.value.source === "super-editor") return {
				x: null,
				y: null
			};
			const zoom = selectionPosition.value.source === "pdf" ? (activeZoom.value ?? 100) / 100 : 1;
			const top = selectionPosition.value.top * zoom;
			const left = selectionPosition.value.left * zoom;
			const right = selectionPosition.value.right * zoom;
			const bottom = selectionPosition.value.bottom * zoom;
			return {
				zIndex: 500,
				borderRadius: "4px",
				top: top + "px",
				left: left + "px",
				height: Math.abs(top - bottom) + "px",
				width: Math.abs(left - right) + "px"
			};
		});
		const handleSelectionChange = (selection) => {
			if (isViewingMode()) {
				resetSelection();
				return;
			}
			if (!selection.selectionBounds || !isCommentsEnabled.value) return;
			resetSelection();
			const isMobileView = window.matchMedia("(max-width: 768px)").matches;
			updateSelection({
				startX: selection.selectionBounds.left,
				startY: selection.selectionBounds.top,
				x: selection.selectionBounds.right,
				y: selection.selectionBounds.bottom,
				source: selection.source
			});
			if (!selectionPosition.value) return;
			const selectionIsWideEnough = Math.abs(selectionPosition.value.left - selectionPosition.value.right) > 5;
			const selectionIsTallEnough = Math.abs(selectionPosition.value.top - selectionPosition.value.bottom) > 5;
			if (!selectionIsWideEnough || !selectionIsTallEnough) {
				selectionLayer.value.style.pointerEvents = "none";
				resetSelection();
				return;
			}
			activeSelection.value = selection;
			const zoom = selection.source === "pdf" || selection.source?.value === "pdf" ? (activeZoom.value ?? 100) / 100 : 1;
			toolsMenuPosition.top = selection.selectionBounds.top * zoom + "px";
			toolsMenuPosition.right = isMobileView ? "0" : "-25px";
		};
		const resetSelection = () => {
			selectionPosition.value = null;
			toolsMenuPosition.top = null;
		};
		const updateSelection = ({ startX, startY, x, y, source, page }) => {
			if (!(typeof startX === "number" || typeof startY === "number") && !(typeof x === "number" || typeof y === "number")) {
				resetSelection();
				return;
			}
			if (!selectionPosition.value) {
				if (startY == null || startX == null) return;
				selectionPosition.value = {
					top: startY,
					left: startX,
					right: startX,
					bottom: startY,
					startX,
					startY,
					source,
					page: page ?? null
				};
			}
			if (typeof startX === "number") selectionPosition.value.startX = startX;
			if (typeof startY === "number") selectionPosition.value.startY = startY;
			if (typeof y === "number") if (y < selectionPosition.value.startY) selectionPosition.value.top = y;
			else selectionPosition.value.bottom = y;
			if (typeof x === "number") if (x < selectionPosition.value.startX) selectionPosition.value.left = x;
			else selectionPosition.value.right = x;
		};
		const getPdfPageNumberFromEvent = (event) => {
			const x = event?.clientX;
			const y = event?.clientY;
			if (typeof x !== "number" || typeof y !== "number") return null;
			const pageEl = document.elementsFromPoint(x, y).find((el) => el?.dataset?.pdfPage != null);
			if (pageEl) {
				const pageNumber = Number(pageEl.dataset?.pageNumber);
				return Number.isFinite(pageNumber) ? pageNumber : null;
			}
			return null;
		};
		const handleSelectionStart = (e) => {
			resetSelection();
			selectionLayer.value.style.pointerEvents = "auto";
			require_vue.nextTick(() => {
				isDragging.value = true;
				selectionLayer.value.style.pointerEvents = "none";
				const pageNumber = getPdfPageNumberFromEvent(e);
				selectionLayer.value.style.pointerEvents = "auto";
				if (!pageNumber) {
					isDragging.value = false;
					selectionLayer.value.style.pointerEvents = "none";
					return;
				}
				const layerBounds = selectionLayer.value.getBoundingClientRect();
				const zoom = activeZoom.value / 100;
				updateSelection({
					startX: (e.clientX - layerBounds.left) / zoom,
					startY: (e.clientY - layerBounds.top) / zoom,
					page: pageNumber,
					source: "pdf"
				});
				selectionLayer.value.addEventListener("mousemove", handleDragMove);
			});
		};
		const handleDragMove = (e) => {
			if (!isDragging.value) return;
			const layerBounds = selectionLayer.value.getBoundingClientRect();
			const zoom = activeZoom.value / 100;
			updateSelection({
				x: (e.clientX - layerBounds.left) / zoom,
				y: (e.clientY - layerBounds.top) / zoom
			});
		};
		const handleDragEnd = (e) => {
			if (!isDragging.value) return;
			selectionLayer.value.removeEventListener("mousemove", handleDragMove);
			if (!selectionPosition.value) return;
			const pageNumber = selectionPosition.value.page ?? getPdfPageNumberFromEvent(e);
			handleSelectionChange(useSelection({
				selectionBounds: {
					top: selectionPosition.value.top,
					left: selectionPosition.value.left,
					right: selectionPosition.value.right,
					bottom: selectionPosition.value.bottom
				},
				page: pageNumber ?? 1,
				documentId: documents.value[0].id,
				source: "pdf"
			}));
			selectionLayer.value.style.pointerEvents = "none";
		};
		const shouldShowSelection = require_vue.computed(() => {
			const config = proxy.$superdoc.config.modules?.comments;
			if (!config || config === false) return false;
			return !config.readOnly;
		});
		const handleSuperEditorPageMarginsChange = (doc, params) => {
			doc.documentMarginsLastChange = params.pageMargins;
		};
		const handlePdfClick = (e) => {
			if (!isCommentsEnabled.value) return;
			resetSelection();
			isDragging.value = true;
			handleSelectionStart(e);
		};
		const handlePdfSelectionRaw = ({ selectionBounds, documentId, page }) => {
			if (!selectionBounds || !documentId) return;
			handleSelectionChange(useSelection({
				selectionBounds,
				documentId,
				page,
				source: "pdf"
			}));
		};
		require_vue.watch(() => activeZoom.value, (zoom) => {
			if (proxy.$superdoc.config.useLayoutEngine !== false) require_src.PresentationEditor.setGlobalZoom((zoom ?? 100) / 100);
			getPDFViewer()?.updateScale((zoom ?? 100) / 100);
			require_vue.nextTick(() => {
				updateWhiteboardPageSizes();
				updateWhiteboardPageOffsets();
			});
		});
		require_vue.watch(getFloatingComments, () => {
			if (!hasInitializedLocations.value) hasInitializedLocations.value = true;
		});
		const { whiteboardModuleConfig, whiteboard, whiteboardPages, whiteboardPageSizes, whiteboardPageOffsets, whiteboardEnabled, whiteboardOpacity, handleWhiteboardPageReady, updateWhiteboardPageSizes, updateWhiteboardPageOffsets } = useWhiteboard({
			proxy,
			layers,
			documents,
			modules
		});
		const getPDFViewer = () => {
			return Array.isArray(pdfViewerRef.value) ? pdfViewerRef.value[0] : pdfViewerRef.value;
		};
		return (_ctx, _cache) => {
			return require_vue.openBlock(), require_vue.createElementBlock("div", {
				class: require_vue.normalizeClass(["superdoc", {
					"superdoc--with-sidebar": showCommentsSidebar.value,
					"superdoc--web-layout": require_vue.unref(proxy).$superdoc.config.viewOptions?.layout === "web",
					"high-contrast": require_vue.unref(isHighContrastMode$1)
				}]),
				style: require_vue.normalizeStyle(superdocStyleVars.value)
			}, [
				require_vue.createBaseVNode("div", {
					class: "superdoc__layers layers",
					ref_key: "layers",
					ref: layers,
					role: "group"
				}, [showToolsFloatingMenu.value ? (require_vue.openBlock(), require_vue.createElementBlock("div", {
					key: 0,
					class: "superdoc__tools tools",
					style: require_vue.normalizeStyle(toolsMenuPosition)
				}, [require_vue.createBaseVNode("div", {
					class: "tools-item",
					"data-id": "is-tool",
					onMousedown: _cache[0] || (_cache[0] = require_vue.withModifiers(($event) => handleToolClick("comments"), ["stop", "prevent"]))
				}, [require_vue.createBaseVNode("div", {
					class: "superdoc__tools-icon",
					innerHTML: require_vue.unref(superdocIcons).comment
				}, null, 8, _hoisted_1)], 32), require_vue.unref(proxy).$superdoc.config.modules.ai ? (require_vue.openBlock(), require_vue.createElementBlock("div", {
					key: 0,
					class: "tools-item",
					"data-id": "is-tool",
					onMousedown: _cache[1] || (_cache[1] = require_vue.withModifiers(($event) => handleToolClick("ai"), ["stop", "prevent"]))
				}, [..._cache[4] || (_cache[4] = [require_vue.createBaseVNode("div", { class: "superdoc__tools-icon ai-tool" }, null, -1)])], 32)) : require_vue.createCommentVNode("", true)], 4)) : require_vue.createCommentVNode("", true), require_vue.createBaseVNode("div", _hoisted_2, [
					isCommentsEnabled.value ? (require_vue.openBlock(), require_vue.createElementBlock("div", {
						key: 0,
						class: "superdoc__selection-layer selection-layer",
						onMousedown: handleSelectionStart,
						onMouseup: handleDragEnd,
						ref_key: "selectionLayer",
						ref: selectionLayer
					}, [require_vue.unref(selectionPosition) && shouldShowSelection.value ? (require_vue.openBlock(), require_vue.createElementBlock("div", {
						key: 0,
						style: require_vue.normalizeStyle(getSelectionPosition.value),
						class: "superdoc__temp-selection temp-selection sd-highlight sd-initial-highlight"
					}, null, 4)) : require_vue.createCommentVNode("", true)], 544)) : require_vue.createCommentVNode("", true),
					"hrbr-fields" in require_vue.unref(modules) && layers.value ? (require_vue.openBlock(), require_vue.createBlock(HrbrFieldsLayer_default, {
						key: 1,
						fields: require_vue.unref(modules)["hrbr-fields"],
						class: "superdoc__comments-layer comments-layer",
						style: { "z-index": "2" },
						ref_key: "hrbrFieldsLayer",
						ref: hrbrFieldsLayer
					}, null, 8, ["fields"])) : require_vue.createCommentVNode("", true),
					layers.value ? (require_vue.openBlock(), require_vue.createBlock(CommentsLayer_default, {
						key: 2,
						class: "superdoc__comments-layer comments-layer",
						style: { "z-index": "3" },
						ref_key: "commentsLayer",
						ref: commentsLayer,
						parent: layers.value,
						user: require_vue.unref(user),
						onHighlightClick: handleHighlightClick
					}, null, 8, ["parent", "user"])) : require_vue.createCommentVNode("", true),
					require_vue.unref(showAiLayer) ? (require_vue.openBlock(), require_vue.createBlock(AiLayer_default, {
						key: 3,
						class: "ai-layer",
						style: { "z-index": "4" },
						ref_key: "aiLayer",
						ref: aiLayer,
						editor: require_vue.unref(proxy).$superdoc.activeEditor
					}, null, 8, ["editor"])) : require_vue.createCommentVNode("", true),
					layers.value && require_vue.unref(whiteboardModuleConfig) ? (require_vue.openBlock(), require_vue.createBlock(WhiteboardLayer_default, {
						key: 4,
						style: { "z-index": "3" },
						whiteboard: require_vue.unref(whiteboard),
						pages: require_vue.unref(whiteboardPages),
						"page-sizes": require_vue.unref(whiteboardPageSizes),
						"page-offsets": require_vue.unref(whiteboardPageOffsets),
						enabled: require_vue.unref(whiteboardEnabled),
						opacity: require_vue.unref(whiteboardOpacity)
					}, null, 8, [
						"whiteboard",
						"pages",
						"page-sizes",
						"page-offsets",
						"enabled",
						"opacity"
					])) : require_vue.createCommentVNode("", true),
					(require_vue.openBlock(true), require_vue.createElementBlock(require_vue.Fragment, null, require_vue.renderList(require_vue.unref(documents), (doc) => {
						return require_vue.openBlock(), require_vue.createElementBlock("div", {
							class: "superdoc__sub-document sub-document",
							key: doc.id
						}, [
							doc.type === require_vue.unref("application/pdf") ? (require_vue.openBlock(), require_vue.createBlock(require_vue.unref(PdfViewer), {
								key: 0,
								file: doc.data,
								"file-id": doc.id,
								config: require_vue.unref(pdfConfig),
								onSelectionRaw: handlePdfSelectionRaw,
								onBypassSelection: handlePdfClick,
								onPageRendered: require_vue.unref(handleWhiteboardPageReady),
								onDocumentReady: _cache[2] || (_cache[2] = ({ documentId, viewerContainer }) => handleDocumentReady(documentId, viewerContainer)),
								ref_for: true,
								ref_key: "pdfViewerRef",
								ref: pdfViewerRef
							}, null, 8, [
								"file",
								"file-id",
								"config",
								"onPageRendered"
							])) : require_vue.createCommentVNode("", true),
							doc.type === require_vue.unref("application/vnd.openxmlformats-officedocument.wordprocessingml.document") ? (require_vue.openBlock(), require_vue.createBlock(require_vue.unref(require_src.SuperEditor_default), {
								key: 1,
								"file-source": doc.data,
								state: doc.state,
								"document-id": doc.id,
								options: {
									...editorOptions(doc),
									rulers: doc.rulers
								},
								onEditorReady,
								onPageMarginsChange: ($event) => handleSuperEditorPageMarginsChange(doc, $event)
							}, null, 8, [
								"file-source",
								"state",
								"document-id",
								"options",
								"onPageMarginsChange"
							])) : require_vue.createCommentVNode("", true),
							doc.type === require_vue.unref("text/html") ? (require_vue.openBlock(), require_vue.createBlock(HtmlViewer_default, {
								key: 2,
								onReady: _cache[3] || (_cache[3] = (id) => handleDocumentReady(id, null)),
								onSelectionChange: handleSelectionChange,
								"file-source": doc.data,
								"document-id": doc.id
							}, null, 8, ["file-source", "document-id"])) : require_vue.createCommentVNode("", true)
						]);
					}), 128))
				])], 512),
				showCommentsSidebar.value ? (require_vue.openBlock(), require_vue.createElementBlock("div", _hoisted_3, [require_vue.createBaseVNode("div", _hoisted_4, [require_vue.unref(hasInitializedLocations) && (require_vue.unref(getFloatingComments).length > 0 || require_vue.unref(pendingComment)) ? (require_vue.openBlock(true), require_vue.createElementBlock(require_vue.Fragment, { key: 0 }, require_vue.renderList(require_vue.unref(documentsWithConverations), (doc) => {
					return require_vue.openBlock(), require_vue.createBlock(FloatingComments_default, {
						parent: layers.value,
						"current-document": doc
					}, null, 8, ["parent", "current-document"]);
				}), 256)) : require_vue.createCommentVNode("", true)])])) : require_vue.createCommentVNode("", true),
				require_vue.unref(showAiWriter) ? (require_vue.openBlock(), require_vue.createElementBlock("div", {
					key: 1,
					class: "ai-writer-container",
					style: require_vue.normalizeStyle(require_vue.unref(aiWriterPosition))
				}, [require_vue.createVNode(require_vue.unref(require_src.AIWriter_default), {
					"selected-text": require_vue.unref(selectedText),
					"handle-close": require_vue.unref(handleAiWriterClose),
					editor: require_vue.unref(proxy).$superdoc.activeEditor,
					"api-key": require_vue.unref(proxy).$superdoc.toolbar?.config?.aiApiKey,
					endpoint: require_vue.unref(proxy).$superdoc.config?.modules?.ai?.endpoint
				}, null, 8, [
					"selected-text",
					"handle-close",
					"editor",
					"api-key",
					"endpoint"
				])], 4)) : require_vue.createCommentVNode("", true)
			], 6);
		};
	}
};
var SuperDoc_default = /* @__PURE__ */ require__plugin_vue_export_helper.__plugin_vue_export_helper_default(_sfc_main, [["__scopeId", "data-v-0e23222a"]]);
var PINIA_DEVTOOLS_SETUP_EVENT = "devtools-plugin:setup";
var PINIA_DEVTOOLS_PLUGIN_ID = "dev.esm.pinia";
var piniaDevtoolsSuppressionState = {
	disabledAppRefCounts: /* @__PURE__ */ new Map(),
	hook: null,
	originalHookEmit: null,
	isHookPropertyPatched: false,
	originalHookPropertyDescriptor: null,
	hookPropertyValue: void 0,
	isQueuePropertyPatched: false,
	originalQueuePropertyDescriptor: null,
	queuePropertyValue: void 0,
	queue: null,
	originalQueuePush: null
};
var isPiniaDevtoolsSetupForSuppressedApp = (event, descriptor) => event === PINIA_DEVTOOLS_SETUP_EVENT && descriptor?.id === PINIA_DEVTOOLS_PLUGIN_ID && descriptor?.app && piniaDevtoolsSuppressionState.disabledAppRefCounts.has(descriptor.app);
var isPiniaDevtoolsQueueEntryForSuppressedApp = (entry) => Array.isArray(entry) && isPiniaDevtoolsSetupForSuppressedApp(PINIA_DEVTOOLS_SETUP_EVENT, entry[0]);
var setDevtoolsQueueValue = (value) => {
	if (piniaDevtoolsSuppressionState.isQueuePropertyPatched) {
		piniaDevtoolsSuppressionState.queuePropertyValue = value;
		return;
	}
	globalThis.__VUE_DEVTOOLS_PLUGINS__ = value;
};
var purgeDevtoolsPluginQueueForApp = (app) => {
	const queue = globalThis.__VUE_DEVTOOLS_PLUGINS__;
	if (!Array.isArray(queue)) return;
	for (let i = queue.length - 1; i >= 0; i--) {
		const [descriptor] = queue[i];
		if (descriptor?.id === PINIA_DEVTOOLS_PLUGIN_ID && descriptor?.app === app) queue.splice(i, 1);
	}
};
var restoreDevtoolsQueuePushPatch = () => {
	const { queue, originalQueuePush } = piniaDevtoolsSuppressionState;
	if (queue && typeof originalQueuePush === "function") queue.push = originalQueuePush;
	piniaDevtoolsSuppressionState.queue = null;
	piniaDevtoolsSuppressionState.originalQueuePush = null;
};
var restoreDevtoolsHookEmitPatch = () => {
	const { hook, originalHookEmit } = piniaDevtoolsSuppressionState;
	if (hook && typeof originalHookEmit === "function") hook.emit = originalHookEmit;
	piniaDevtoolsSuppressionState.hook = null;
	piniaDevtoolsSuppressionState.originalHookEmit = null;
};
var ensureDevtoolsQueuePushPatched = () => {
	const existingQueue = globalThis.__VUE_DEVTOOLS_PLUGINS__;
	if (existingQueue == null) {
		setDevtoolsQueueValue([]);
		ensureDevtoolsQueuePushPatched();
		return;
	}
	if (!Array.isArray(existingQueue)) return;
	const queue = existingQueue;
	if (piniaDevtoolsSuppressionState.queue === queue) return;
	restoreDevtoolsQueuePushPatch();
	const originalQueuePush = queue.push;
	if (typeof originalQueuePush !== "function") return;
	piniaDevtoolsSuppressionState.queue = queue;
	piniaDevtoolsSuppressionState.originalQueuePush = originalQueuePush;
	queue.push = function patchedQueuePush(...entries) {
		const retainedEntries = entries.filter((entry) => !isPiniaDevtoolsQueueEntryForSuppressedApp(entry));
		if (retainedEntries.length === 0) return this.length;
		return originalQueuePush.apply(this, retainedEntries);
	};
};
var ensureDevtoolsQueueAssignmentPatched = () => {
	if (piniaDevtoolsSuppressionState.isQueuePropertyPatched) {
		ensureDevtoolsQueuePushPatched();
		return;
	}
	const queueDescriptor = Object.getOwnPropertyDescriptor(globalThis, "__VUE_DEVTOOLS_PLUGINS__");
	if (queueDescriptor?.configurable === false) {
		ensureDevtoolsQueuePushPatched();
		return;
	}
	piniaDevtoolsSuppressionState.originalQueuePropertyDescriptor = queueDescriptor ?? null;
	piniaDevtoolsSuppressionState.queuePropertyValue = globalThis.__VUE_DEVTOOLS_PLUGINS__;
	Object.defineProperty(globalThis, "__VUE_DEVTOOLS_PLUGINS__", {
		configurable: true,
		enumerable: queueDescriptor?.enumerable ?? true,
		get() {
			return piniaDevtoolsSuppressionState.queuePropertyValue;
		},
		set(value) {
			piniaDevtoolsSuppressionState.queuePropertyValue = value;
			ensureDevtoolsQueuePushPatched();
		}
	});
	piniaDevtoolsSuppressionState.isQueuePropertyPatched = true;
	ensureDevtoolsQueuePushPatched();
};
var restoreDevtoolsQueueAssignmentPatch = () => {
	if (!piniaDevtoolsSuppressionState.isQueuePropertyPatched) return;
	const { queuePropertyValue, originalQueuePropertyDescriptor } = piniaDevtoolsSuppressionState;
	delete globalThis.__VUE_DEVTOOLS_PLUGINS__;
	if (originalQueuePropertyDescriptor) if ("value" in originalQueuePropertyDescriptor) Object.defineProperty(globalThis, "__VUE_DEVTOOLS_PLUGINS__", {
		configurable: originalQueuePropertyDescriptor.configurable,
		enumerable: originalQueuePropertyDescriptor.enumerable,
		writable: originalQueuePropertyDescriptor.writable,
		value: queuePropertyValue
	});
	else {
		Object.defineProperty(globalThis, "__VUE_DEVTOOLS_PLUGINS__", originalQueuePropertyDescriptor);
		if (typeof originalQueuePropertyDescriptor.set === "function") originalQueuePropertyDescriptor.set.call(globalThis, queuePropertyValue);
	}
	else if (queuePropertyValue !== void 0) globalThis.__VUE_DEVTOOLS_PLUGINS__ = queuePropertyValue;
	piniaDevtoolsSuppressionState.isQueuePropertyPatched = false;
	piniaDevtoolsSuppressionState.originalQueuePropertyDescriptor = null;
	piniaDevtoolsSuppressionState.queuePropertyValue = void 0;
};
var ensureDevtoolsHookEmitPatched = () => {
	const hook = globalThis?.__VUE_DEVTOOLS_GLOBAL_HOOK__;
	if (!hook || typeof hook.emit !== "function") return;
	if (piniaDevtoolsSuppressionState.hook === hook) return;
	restoreDevtoolsHookEmitPatch();
	const originalHookEmit = hook.emit;
	piniaDevtoolsSuppressionState.hook = hook;
	piniaDevtoolsSuppressionState.originalHookEmit = originalHookEmit;
	hook.emit = function patchedEmit(event, ...args) {
		const [pluginDescriptor] = args;
		if (isPiniaDevtoolsSetupForSuppressedApp(event, pluginDescriptor)) return;
		return originalHookEmit.call(this, event, ...args);
	};
};
var ensureDevtoolsHookAssignmentPatched = () => {
	if (piniaDevtoolsSuppressionState.isHookPropertyPatched) {
		ensureDevtoolsHookEmitPatched();
		return;
	}
	const hookDescriptor = Object.getOwnPropertyDescriptor(globalThis, "__VUE_DEVTOOLS_GLOBAL_HOOK__");
	if (hookDescriptor?.configurable === false) {
		ensureDevtoolsHookEmitPatched();
		return;
	}
	piniaDevtoolsSuppressionState.originalHookPropertyDescriptor = hookDescriptor ?? null;
	piniaDevtoolsSuppressionState.hookPropertyValue = globalThis.__VUE_DEVTOOLS_GLOBAL_HOOK__;
	Object.defineProperty(globalThis, "__VUE_DEVTOOLS_GLOBAL_HOOK__", {
		configurable: true,
		enumerable: hookDescriptor?.enumerable ?? true,
		get() {
			return piniaDevtoolsSuppressionState.hookPropertyValue;
		},
		set(value) {
			piniaDevtoolsSuppressionState.hookPropertyValue = value;
			ensureDevtoolsHookEmitPatched();
		}
	});
	piniaDevtoolsSuppressionState.isHookPropertyPatched = true;
	ensureDevtoolsHookEmitPatched();
};
var restoreDevtoolsHookAssignmentPatch = () => {
	if (!piniaDevtoolsSuppressionState.isHookPropertyPatched) return;
	const { hookPropertyValue, originalHookPropertyDescriptor } = piniaDevtoolsSuppressionState;
	delete globalThis.__VUE_DEVTOOLS_GLOBAL_HOOK__;
	if (originalHookPropertyDescriptor) if ("value" in originalHookPropertyDescriptor) Object.defineProperty(globalThis, "__VUE_DEVTOOLS_GLOBAL_HOOK__", {
		configurable: originalHookPropertyDescriptor.configurable,
		enumerable: originalHookPropertyDescriptor.enumerable,
		writable: originalHookPropertyDescriptor.writable,
		value: hookPropertyValue
	});
	else {
		Object.defineProperty(globalThis, "__VUE_DEVTOOLS_GLOBAL_HOOK__", originalHookPropertyDescriptor);
		if (typeof originalHookPropertyDescriptor.set === "function") originalHookPropertyDescriptor.set.call(globalThis, hookPropertyValue);
	}
	else if (hookPropertyValue !== void 0) globalThis.__VUE_DEVTOOLS_GLOBAL_HOOK__ = hookPropertyValue;
	piniaDevtoolsSuppressionState.isHookPropertyPatched = false;
	piniaDevtoolsSuppressionState.originalHookPropertyDescriptor = null;
	piniaDevtoolsSuppressionState.hookPropertyValue = void 0;
};
var restoreDevtoolsSuppressionPatchesIfIdle = () => {
	if (piniaDevtoolsSuppressionState.disabledAppRefCounts.size > 0) return;
	restoreDevtoolsHookEmitPatch();
	restoreDevtoolsHookAssignmentPatch();
	restoreDevtoolsQueuePushPatch();
	restoreDevtoolsQueueAssignmentPatch();
};
var setPiniaDevtoolsSuppressedForApp = (app, isSuppressed) => {
	if (!isSuppressed) return () => {};
	const refCount = piniaDevtoolsSuppressionState.disabledAppRefCounts.get(app) ?? 0;
	piniaDevtoolsSuppressionState.disabledAppRefCounts.set(app, refCount + 1);
	ensureDevtoolsHookAssignmentPatched();
	ensureDevtoolsQueueAssignmentPatched();
	return () => {
		const currentRefCount = piniaDevtoolsSuppressionState.disabledAppRefCounts.get(app);
		if (!currentRefCount) return;
		if (currentRefCount === 1) piniaDevtoolsSuppressionState.disabledAppRefCounts.delete(app);
		else piniaDevtoolsSuppressionState.disabledAppRefCounts.set(app, currentRefCount - 1);
		restoreDevtoolsSuppressionPatchesIfIdle();
	};
};
const createSuperdocVueApp = ({ disablePiniaDevtools = false } = {}) => {
	const app = require_vue.createApp(SuperDoc_default);
	const pinia = createPinia();
	const cleanupPiniaDevtoolsSuppression = setPiniaDevtoolsSuppressedForApp(app, disablePiniaDevtools);
	let superdocStore;
	let commentsStore;
	let highContrastModeStore;
	try {
		app.use(pinia);
		if (disablePiniaDevtools) purgeDevtoolsPluginQueueForApp(app);
		app.directive("click-outside", require_src.v_click_outside_default);
		superdocStore = useSuperdocStore();
		commentsStore = useCommentsStore();
		highContrastModeStore = useHighContrastMode();
	} catch (error) {
		cleanupPiniaDevtoolsSuppression();
		throw error;
	}
	if (typeof app.unmount === "function") {
		const originalUnmount = app.unmount.bind(app);
		app.unmount = (...args) => {
			cleanupPiniaDevtoolsSuppression();
			return originalUnmount(...args);
		};
	}
	return {
		app,
		pinia,
		superdocStore,
		commentsStore,
		highContrastModeStore
	};
};
var MIME_TYPES = {
	docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
	pdf: "application/pdf",
	zip: "application/zip",
	html: "text/html",
	txt: "text/plain;charset=utf-8",
	json: "application/json"
};
var getMimeType = (extension) => {
	if (!extension || typeof extension.toLowerCase !== "function") return "application/octet-stream";
	return MIME_TYPES[extension.toLowerCase()] || "application/octet-stream";
};
var ensureBlob = (data, extension) => {
	if (data instanceof Blob) return data;
	const mimeType = getMimeType(extension);
	if (data instanceof ArrayBuffer) return new Blob([data], { type: mimeType });
	if (ArrayBuffer.isView(data)) {
		const { buffer, byteOffset, byteLength } = data;
		const slice = buffer.slice(byteOffset, byteOffset + byteLength);
		return new Blob([slice], { type: mimeType });
	}
	if (typeof data === "string") return new Blob([data], { type: mimeType });
	if (data == null) throw new TypeError("createDownload requires a Blob, ArrayBuffer, or ArrayBufferView.");
	throw new TypeError(`Cannot create download from value of type ${typeof data}`);
};
const createDownload = (data, name, extension) => {
	const blob = ensureBlob(data, extension);
	if (typeof URL === "undefined" || typeof URL.createObjectURL !== "function") return blob;
	if (typeof document === "undefined" || typeof document.createElement !== "function") return blob;
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = `${name}.${extension}`;
	const shouldAppend = document.body && typeof document.body.appendChild === "function";
	if (shouldAppend) document.body.appendChild(a);
	a.click();
	if (shouldAppend) document.body.removeChild(a);
	if (typeof URL.revokeObjectURL === "function") setTimeout(() => URL.revokeObjectURL(url), 0);
	return blob;
};
const cleanName = (currentName) => {
	const lowerName = currentName.toLowerCase();
	if (lowerName.endsWith(".docx")) return currentName.slice(0, -5);
	if (lowerName.endsWith(".pdf")) return currentName.slice(0, -4);
	return currentName;
};
var EventEmitter$1 = class {
	#events = /* @__PURE__ */ new Map();
	on(name, fn) {
		const callbacks = this.#events.get(name);
		if (callbacks) callbacks.push(fn);
		else this.#events.set(name, [fn]);
	}
	emit(name, ...args) {
		const callbacks = this.#events.get(name);
		if (!callbacks) return;
		for (const fn of callbacks) fn.apply(this, args);
	}
	off(name, fn) {
		const callbacks = this.#events.get(name);
		if (!callbacks) return;
		if (fn) this.#events.set(name, callbacks.filter((cb) => cb !== fn));
		else this.#events.delete(name);
	}
	once(name, fn) {
		const wrapper = (...args) => {
			this.off(name, wrapper);
			fn.apply(this, args);
		};
		this.on(name, wrapper);
	}
	removeAllListeners() {
		this.#events = /* @__PURE__ */ new Map();
	}
};
function flattenPoints(points) {
	return points.flatMap((pair) => [pair[0], pair[1]]);
}
function getRandomId(prefix = "id") {
	return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function createTextarea(options = {}) {
	const { value = "", left, top, width, height, fontSize = 16, fontFamily = "Arial, sans-serif", color = "#000", background = "transparent", resize = "none" } = options;
	const textarea = document.createElement("textarea");
	textarea.value = value;
	const style = textarea.style;
	style.position = "absolute";
	if (left != null) style.left = `${left}px`;
	if (top != null) style.top = `${top}px`;
	if (width != null) style.width = typeof width === "number" ? `${width}px` : width;
	if (height != null) style.height = typeof height === "number" ? `${height}px` : height;
	style.minWidth = 120;
	style.fontSize = typeof fontSize === "number" ? `${fontSize}px` : fontSize;
	style.fontFamily = fontFamily;
	style.color = color;
	style.background = background;
	style.border = "2px solid #3c97fe80";
	style.padding = "2px 4px";
	style.margin = "0";
	style.zIndex = "1000";
	style.overflow = "hidden";
	style.resize = resize;
	style.outline = "none";
	return textarea;
}
var DEFAULT_TEXT_FONT_SIZE = 18;
var WhiteboardPage = class {
	#Renderer = null;
	#stage = null;
	#layer = null;
	#strokesLayer = null;
	#transformer = null;
	#containerEl = null;
	#pendingImageIds = /* @__PURE__ */ new Set();
	#isDrawing = false;
	#currentLine = null;
	#currentPoints = [];
	#currentStrokeWidth = null;
	#currentTool = "select";
	#enabled = false;
	#selectedNode = null;
	#strokeColor = "#2293fb";
	#strokeWidth = 5;
	#onChange = null;
	#onToolChange = null;
	constructor(props) {
		this.pageIndex = null;
		this.strokes = [];
		this.text = [];
		this.images = [];
		this.size = null;
		this.originalSize = null;
		this.#init(props);
	}
	#init(props) {
		this.#Renderer = props.Renderer;
		this.#enabled = props.enabled;
		this.pageIndex = props.pageIndex;
		this.#onChange = props.onChange;
		this.#onToolChange = props.onToolChange;
	}
	#toNormalizedPoint(x, y) {
		const width = this.size?.width || 1;
		const height = this.size?.height || 1;
		return {
			xN: x / width,
			yN: y / height
		};
	}
	#fromNormalizedPoint(xN, yN) {
		const width = this.size?.width || 1;
		const height = this.size?.height || 1;
		return {
			x: xN * width,
			y: yN * height
		};
	}
	#toNormalizedSize(width, height) {
		const pageWidth = this.size?.width || 1;
		const pageHeight = this.size?.height || 1;
		return {
			wN: width / pageWidth,
			hN: height / pageHeight
		};
	}
	#fromNormalizedSize(wN, hN) {
		const pageWidth = this.size?.width || 1;
		const pageHeight = this.size?.height || 1;
		return {
			width: wN * pageWidth,
			height: hN * pageHeight
		};
	}
	#fromNormalizedStroke(stroke) {
		const { width: pageWidth = 1, height: pageHeight = 1 } = this.size || {};
		return {
			points: (Array.isArray(stroke.pointsN) ? stroke.pointsN : []).map((pair) => {
				return [pair[0] * pageWidth, pair[1] * pageHeight];
			}),
			strokeWidth: Number.isFinite(stroke.widthN) ? stroke.widthN * ((pageWidth + pageHeight) / 2) : this.#strokeWidth
		};
	}
	#toNormalizedStroke(stroke) {
		const { width: pageWidth = 1, height: pageHeight = 1 } = this.size || {};
		return {
			pointsN: (Array.isArray(stroke.points) ? stroke.points : []).map((pair) => [pair[0] / pageWidth, pair[1] / pageHeight]),
			widthN: Number.isFinite(stroke.width) ? stroke.width / ((pageWidth + pageHeight) / 2) : void 0
		};
	}
	#fromNormalizedText(item) {
		const { width: pageWidth = 1, height: pageHeight = 1 } = this.size || {};
		return {
			x: (item.xN ?? 0) * pageWidth,
			y: (item.yN ?? 0) * pageHeight,
			width: Number.isFinite(item.widthN) ? item.widthN * pageWidth : void 0,
			fontSize: Number.isFinite(item.fontSizeN) ? item.fontSizeN * pageHeight : DEFAULT_TEXT_FONT_SIZE
		};
	}
	#toNormalizedText(item) {
		const { width: pageWidth = 1, height: pageHeight = 1 } = this.size || {};
		const originalHeight = this.originalSize?.height ?? pageHeight;
		return {
			xN: (item.x ?? 0) / pageWidth,
			yN: (item.y ?? 0) / pageHeight,
			widthN: Number.isFinite(item.width) ? item.width / pageWidth : null,
			fontSizeN: Number.isFinite(item.fontSize) ? item.fontSize / originalHeight : DEFAULT_TEXT_FONT_SIZE / originalHeight
		};
	}
	#fromNormalizedImage(item) {
		const { width: pageWidth = 1, height: pageHeight = 1 } = this.size || {};
		return {
			x: (item.xN ?? 0) * pageWidth,
			y: (item.yN ?? 0) * pageHeight,
			width: Number.isFinite(item.widthN) ? item.widthN * pageWidth : void 0,
			height: Number.isFinite(item.heightN) ? item.heightN * pageHeight : void 0
		};
	}
	#toNormalizedImage(item) {
		const { width: pageWidth = 1, height: pageHeight = 1 } = this.size || {};
		return {
			xN: (item.x ?? 0) / pageWidth,
			yN: (item.y ?? 0) / pageHeight,
			widthN: Number.isFinite(item.width) ? item.width / pageWidth : null,
			heightN: Number.isFinite(item.height) ? item.height / pageHeight : null
		};
	}
	#getCurrentScale() {
		const current = this.size?.width;
		const original = this.originalSize?.width ?? current;
		if (!Number.isFinite(current) || !Number.isFinite(original) || !original) return 1;
		return current / original;
	}
	#attachEventListeners() {
		if (!this.#stage || !this.#layer) return;
		this.#stage.on("mousedown touchstart", (event) => {
			this.#handleDrawStart(event);
		});
		this.#stage.on("mousemove touchmove", (event) => {
			this.#handleDrawMove(event);
		});
		this.#stage.on("mouseup touchend", (event) => {
			this.#handleDrawEnd(event);
		});
		this.#stage.on("click tap", (event) => {
			this.#handleStageClick(event);
		});
		window.addEventListener("keydown", this.#handleKeydown);
	}
	setTool(tool) {
		this.#currentTool = tool;
		this.#updateStrokesLayerListening();
		this.#clearSelection();
		this.render();
	}
	getTool() {
		return this.#currentTool;
	}
	setEnabled(enabled) {
		this.#enabled = Boolean(enabled);
		this.#updateStrokesLayerListening();
		this.#clearSelection();
		this.render();
	}
	isEnabled() {
		return this.#enabled;
	}
	setSize(size) {
		if (!size) return;
		const { width, height, originalWidth, originalHeight } = size;
		this.size = {
			width,
			height
		};
		this.originalSize = {
			width: originalWidth ?? null,
			height: originalHeight ?? null
		};
	}
	resize(width, height) {
		if (!this.#stage) return;
		this.#stage.size({
			width,
			height
		});
		this.#applyPixelRatio();
		this.render();
	}
	mount(container) {
		if (!container) return;
		if (this.#stage && this.#containerEl === container) return;
		if (this.#stage) this.destroy();
		const width = this.size?.width || container.clientWidth || 1;
		const height = this.size?.height || container.clientHeight || 1;
		this.#containerEl = container;
		this.#stage = new this.#Renderer.Stage({
			container,
			width,
			height
		});
		this.#layer = new this.#Renderer.Layer();
		this.#strokesLayer = new this.#Renderer.Layer();
		this.#stage.add(this.#layer);
		this.#stage.add(this.#strokesLayer);
		this.#applyPixelRatio();
		this.#updateStrokesLayerListening();
		this.#attachEventListeners();
		this.render();
	}
	render() {
		if (!this.#layer) return;
		if (this.#transformer) {
			this.#transformer.destroy();
			this.#transformer = null;
		}
		this.#layer.find(".wb-text").forEach((node) => node.destroy());
		this.#strokesLayer.destroyChildren();
		this.renderStrokes();
		this.renderText();
		this.renderImages();
		this.#layer.batchDraw();
		this.#strokesLayer.batchDraw();
	}
	#applyPixelRatio() {
		const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
		if (this.#layer?.getCanvas) this.#layer.getCanvas().setPixelRatio(ratio);
		if (this.#strokesLayer?.getCanvas) this.#strokesLayer.getCanvas().setPixelRatio(ratio);
	}
	#updateStrokesLayerListening() {
		if (!this.#strokesLayer) return;
		const isDrawMode = this.#currentTool === "draw" || this.#currentTool === "erase";
		const isListening = Boolean(this.#enabled && isDrawMode);
		this.#strokesLayer.listening(isListening);
	}
	renderStrokes() {
		this.strokes.forEach((stroke) => {
			const { points, strokeWidth } = this.#fromNormalizedStroke(stroke);
			const line = new this.#Renderer.Line({
				points: flattenPoints(points),
				stroke: stroke.color || this.#strokeColor,
				strokeWidth,
				lineCap: "round",
				lineJoin: "round",
				globalCompositeOperation: stroke.type === "erase" ? "destination-out" : "source-over"
			});
			line.name("wb-stroke");
			this.#strokesLayer.add(line);
		});
	}
	renderText() {
		this.text.forEach((item) => {
			const { x, y, width, fontSize } = this.#fromNormalizedText(item);
			const textNode = new this.#Renderer.Text({
				x,
				y,
				text: item.content,
				fontSize,
				fontFamily: "Arial, sans-serif",
				fill: "#2293fb",
				draggable: this.#currentTool === "select",
				width
			});
			textNode.name("wb-text");
			textNode._whiteboardId = item.id;
			this.#attachTextNodeEvents(textNode, item);
			this.#layer.add(textNode);
		});
	}
	#attachTextNodeEvents(textNode, item) {
		textNode.on("click tap", (event) => {
			if (this.#currentTool !== "select" || !this.#enabled) return;
			event.cancelBubble = true;
			this.#selectNode(textNode);
		});
		textNode.on("dragend", () => {
			const { xN, yN } = this.#toNormalizedText({
				x: textNode.x(),
				y: textNode.y(),
				fontSize: item.fontSizeN ? item.fontSizeN * (this.size?.height || 1) : DEFAULT_TEXT_FONT_SIZE,
				width: item.widthN ? item.widthN * (this.size?.width || 1) : null
			});
			item.xN = xN;
			item.yN = yN;
			this.#triggerChanged();
		});
		textNode.on("transform", () => {
			textNode.scaleY(1);
			textNode.setAttrs({
				width: textNode.width() * textNode.scaleX(),
				scaleX: 1
			});
		});
		textNode.on("transformend", () => {
			textNode.setAttrs({
				width: Math.max(1, textNode.width() * textNode.scaleX()),
				scaleX: 1,
				scaleY: 1
			});
			const nextWidth = textNode.width();
			const pageWidth = this.size?.width || 1;
			item.widthN = nextWidth / pageWidth;
			item.xN = textNode.x() / pageWidth;
			item.yN = textNode.y() / (this.size?.height || 1);
			this.#triggerChanged();
		});
		textNode.on("dblclick dbltap", (event) => {
			if (this.#currentTool !== "select" || !this.#enabled) return;
			event.cancelBubble = true;
			this.#editTextNode(textNode, item);
		});
	}
	renderImages() {
		const existingNodes = this.#layer?.find(".wb-image") ?? [];
		const existingById = /* @__PURE__ */ new Map();
		existingNodes.forEach((node) => {
			existingById.set(node._whiteboardId, node);
		});
		const imageIds = new Set(this.images.map((item) => item.id));
		existingNodes.forEach((node) => {
			if (!imageIds.has(node._whiteboardId)) node.destroy();
		});
		const renderImageItem = (item, name) => {
			const { x, y, width, height } = this.#fromNormalizedImage(item);
			const existing = existingById.get(item.id);
			if (existing) {
				if (Number.isFinite(x)) existing.x(x);
				if (Number.isFinite(y)) existing.y(y);
				if (Number.isFinite(width)) existing.width(width);
				if (Number.isFinite(height)) existing.height(height);
				existing.draggable(this.#currentTool === "select");
				return;
			}
			if (this.#pendingImageIds.has(item.id)) return;
			this.#pendingImageIds.add(item.id);
			const imageObj = new window.Image();
			imageObj.crossOrigin = "Anonymous";
			imageObj.onload = () => {
				if (existingById.get(item.id)) {
					this.#pendingImageIds.delete(item.id);
					return;
				}
				if (!this.#layer) {
					this.#pendingImageIds.delete(item.id);
					return;
				}
				const imageNode = new this.#Renderer.Image({
					x,
					y,
					image: imageObj,
					width: width ?? imageObj.width,
					height: height ?? imageObj.height,
					draggable: this.#currentTool === "select"
				});
				imageNode.name(name);
				imageNode._whiteboardId = item.id;
				this.#attachImageNodeEvents(imageNode, item);
				this.#layer.add(imageNode);
				this.#layer.batchDraw();
				this.#pendingImageIds.delete(item.id);
			};
			imageObj.onerror = () => {
				this.#pendingImageIds.delete(item.id);
			};
			imageObj.src = item.src;
		};
		this.images.forEach((item) => renderImageItem(item, "wb-image"));
	}
	#attachImageNodeEvents(imageNode, item) {
		imageNode.on("click tap", (event) => {
			if (this.#currentTool !== "select" || !this.#enabled) return;
			event.cancelBubble = true;
			this.#selectNode(imageNode);
		});
		imageNode.on("dragend", () => {
			const pageWidth = this.size?.width || 1;
			const pageHeight = this.size?.height || 1;
			item.xN = imageNode.x() / pageWidth;
			item.yN = imageNode.y() / pageHeight;
			this.#triggerChanged();
		});
		imageNode.on("transformend", () => {
			const scaleX = imageNode.scaleX();
			const scaleY = imageNode.scaleY();
			const nextWidth = Math.max(1, imageNode.width() * scaleX);
			const nextHeight = Math.max(1, imageNode.height() * scaleY);
			imageNode.scale({
				x: 1,
				y: 1
			});
			imageNode.width(nextWidth);
			imageNode.height(nextHeight);
			const pageWidth = this.size?.width || 1;
			const pageHeight = this.size?.height || 1;
			item.widthN = nextWidth / pageWidth;
			item.heightN = nextHeight / pageHeight;
			item.xN = imageNode.x() / pageWidth;
			item.yN = imageNode.y() / pageHeight;
			this.#triggerChanged();
		});
	}
	destroy() {
		if (this.#stage) this.#stage.destroy();
		this.#stage = null;
		this.#layer = null;
		this.#strokesLayer = null;
		this.#containerEl = null;
		this.#isDrawing = false;
		this.#currentLine = null;
		this.#currentPoints = [];
		this.#selectedNode = null;
		this.#transformer = null;
		window.removeEventListener("keydown", this.#handleKeydown);
	}
	toJSON() {
		return {
			strokes: this.strokes,
			text: this.text,
			images: this.images
		};
	}
	applyData(data = {}) {
		const strokes = Array.isArray(data.strokes) ? data.strokes : [];
		const text = Array.isArray(data.text) ? data.text : [];
		const images = Array.isArray(data.images) ? data.images : [];
		this.strokes = strokes;
		this.text = text;
		this.images = images;
		this.render();
	}
	#triggerChanged() {
		if (this.#onChange) this.#onChange();
	}
	addStroke(stroke) {
		if (!stroke || !Array.isArray(stroke.points)) return;
		const { pointsN, widthN } = this.#toNormalizedStroke(stroke);
		this.strokes.push({
			pointsN,
			widthN,
			color: stroke.color,
			type: stroke.type
		});
	}
	addText(item) {
		if (!item || typeof item.content !== "string") return;
		const { xN, yN, widthN, fontSizeN } = this.#toNormalizedText(item);
		this.text.push({
			id: item.id ?? getRandomId("text"),
			xN,
			yN,
			content: item.content,
			fontSizeN,
			widthN
		});
		this.render();
		this.#triggerChanged();
	}
	addImage(item) {
		if (!item || !item.src) return;
		const { xN, yN, widthN, heightN } = this.#toNormalizedImage(item);
		const imageItem = {
			id: item.id ?? getRandomId("image"),
			stickerId: item.stickerId ?? (item.type === "sticker" ? item.id ?? null : null),
			xN,
			yN,
			src: item.src,
			widthN,
			heightN,
			type: item.type ?? "image"
		};
		this.images.push(imageItem);
		this.render();
		this.#triggerChanged();
	}
	#clearSelection() {
		if (!this.#transformer) return;
		this.#transformer.destroy();
		this.#transformer = null;
		this.#selectedNode = null;
		this.#layer?.batchDraw();
	}
	#selectNode(node) {
		if (!this.#layer) return;
		this.#selectedNode = node;
		const isText = node.name && node.name() === "wb-text";
		const anchors = isText ? ["middle-left", "middle-right"] : [
			"top-left",
			"top-right",
			"bottom-left",
			"bottom-right"
		];
		const boundBoxFunc = (oldBox, newBox) => {
			const min$1 = 20;
			if (newBox.width < min$1) return oldBox;
			if (isText) return {
				...newBox,
				height: oldBox.height,
				y: oldBox.y
			};
			if (newBox.height < min$1) return oldBox;
			return newBox;
		};
		if (!this.#transformer) {
			this.#transformer = new this.#Renderer.Transformer({
				nodes: [node],
				enabledAnchors: anchors,
				rotateEnabled: false,
				keepRatio: false,
				boundBoxFunc
			});
			this.#layer.add(this.#transformer);
		} else {
			this.#transformer.nodes([node]);
			this.#transformer.enabledAnchors(anchors);
			this.#transformer.boundBoxFunc(boundBoxFunc);
		}
		this.#layer.batchDraw();
	}
	#deleteSelectedNode() {
		if (!this.#selectedNode) return;
		const node = this.#selectedNode;
		const name = node.name && node.name();
		const handler = {
			"wb-text": () => {
				const id = node._whiteboardId;
				this.text = this.text.filter((item) => item.id !== id);
			},
			"wb-image": () => {
				const id = node._whiteboardId;
				this.images = this.images.filter((item) => item.id !== id);
			}
		}[name];
		if (handler) handler();
		node.destroy();
		this.#clearSelection();
		this.render();
	}
	#handleKeydown = (event) => {
		if (!this.#selectedNode || !this.#enabled || this.#currentTool !== "select") return;
		const targetTag = event.target?.tagName;
		if (targetTag === "INPUT" || targetTag === "TEXTAREA") return;
		if (event.key === "Backspace" || event.key === "Delete") {
			event.preventDefault();
			this.#deleteSelectedNode();
			this.#triggerChanged();
		}
	};
	#handleStageClick(event) {
		if (!this.#enabled || !this.#stage) return;
		const handler = {
			text: () => {
				const pos = this.#stage.getPointerPosition();
				if (!pos) return;
				this.#startTextInput(pos.x, pos.y);
			},
			select: () => {
				if (event?.target === this.#stage) this.#clearSelection();
			}
		}[this.#currentTool];
		if (handler) handler();
	}
	#handleDrawStart() {
		if (!this.#enabled || this.#currentTool !== "draw" && this.#currentTool !== "erase") return;
		this.#isDrawing = true;
		const pos = this.#stage.getPointerPosition();
		if (!pos) return;
		const isErase = this.#currentTool === "erase";
		const strokeWidth = this.#strokeWidth * this.#getCurrentScale();
		this.#currentPoints = [pos.x, pos.y];
		this.#currentLine = new this.#Renderer.Line({
			points: this.#currentPoints,
			stroke: this.#strokeColor,
			strokeWidth: isErase ? strokeWidth * 3 : strokeWidth,
			lineCap: "round",
			lineJoin: "round",
			globalCompositeOperation: isErase ? "destination-out" : "source-over"
		});
		this.#currentStrokeWidth = strokeWidth;
		this.#strokesLayer.add(this.#currentLine);
	}
	#handleDrawMove() {
		if (!this.#enabled || this.#currentTool !== "draw" && this.#currentTool !== "erase") return;
		if (!this.#isDrawing || !this.#currentLine) return;
		const pos = this.#stage.getPointerPosition();
		if (!pos) return;
		this.#currentPoints.push(pos.x, pos.y);
		this.#currentLine.points(this.#currentPoints);
		this.#strokesLayer.batchDraw();
	}
	#handleDrawEnd() {
		if (!this.#enabled || this.#currentTool !== "draw" && this.#currentTool !== "erase") return;
		if (!this.#isDrawing || !this.#currentLine) return;
		this.#isDrawing = false;
		const pairs = [];
		for (let i = 0; i < this.#currentPoints.length; i += 2) pairs.push([this.#currentPoints[i], this.#currentPoints[i + 1]]);
		const isErase = this.#currentTool === "erase";
		const baseWidth = this.#currentStrokeWidth ?? this.#strokeWidth;
		this.addStroke({
			points: pairs,
			color: this.#strokeColor,
			width: isErase ? baseWidth * 3 : baseWidth,
			type: isErase ? "erase" : "draw"
		});
		this.#triggerChanged();
		this.#currentLine = null;
		this.#currentPoints = [];
		this.#currentStrokeWidth = null;
	}
	#startTextInput(x, y) {
		if (!this.#containerEl) return;
		const fontSize = DEFAULT_TEXT_FONT_SIZE * this.#getCurrentScale();
		const textarea = createTextarea({
			left: x,
			top: y,
			height: Math.ceil(fontSize * 1.4),
			background: "transparent",
			fontSize,
			color: "#2293fb"
		});
		this.#containerEl.append(textarea);
		textarea.focus();
		textarea.select();
		let finished = false;
		const finish = () => {
			if (finished) return;
			finished = true;
			const text = textarea.value.trim();
			if (text) {
				this.addText({
					x,
					y,
					content: text
				});
				if (this.#currentTool === "text" && this.#onToolChange) this.#onToolChange("select");
			}
			if (textarea.parentNode === this.#containerEl) this.#containerEl.removeChild(textarea);
		};
		textarea.addEventListener("keydown", (event) => {
			if (event.key === "Enter" && !event.shiftKey) {
				event.preventDefault();
				finish();
			}
			if (event.key === "Escape") {
				event.preventDefault();
				finish();
			}
		});
		textarea.addEventListener("blur", finish);
	}
	#editTextNode(textNode, item) {
		if (!this.#containerEl || !this.#stage) return;
		this.#clearSelection();
		const textPosition = textNode.position();
		const textarea = createTextarea({
			value: textNode.text(),
			left: textPosition.x,
			top: textPosition.y,
			width: Math.max(textNode.width(), 120),
			height: Math.max(textNode.height(), 24),
			fontSize: textNode.fontSize(),
			fontFamily: textNode.fontFamily(),
			color: textNode.fill ? textNode.fill() : "#2293fb",
			background: "white",
			resize: "both"
		});
		this.#containerEl.appendChild(textarea);
		textarea.focus();
		textarea.select();
		let finished = false;
		const finish = () => {
			if (finished) return;
			finished = true;
			const value = textarea.value.trim();
			if (value) {
				textNode.text(value);
				item.content = value;
				this.#layer.batchDraw();
				this.#triggerChanged();
			}
			if (textarea.parentNode) textarea.parentNode.removeChild(textarea);
		};
		textarea.addEventListener("keydown", (event) => {
			if (event.key === "Enter" && !event.shiftKey) {
				event.preventDefault();
				finish();
			}
			if (event.key === "Escape") {
				event.preventDefault();
				finish();
			}
		});
		textarea.addEventListener("blur", finish);
	}
};
var Whiteboard = class extends EventEmitter$1 {
	#Renderer = null;
	#superdoc = null;
	#pages = /* @__PURE__ */ new Map();
	#registry = /* @__PURE__ */ new Map();
	#currentTool = "select";
	#enabled = false;
	#opacity = 1;
	#onChange = null;
	#onSetData = null;
	#onEnabledChange = null;
	constructor(props = {}) {
		super();
		this.#init(props);
	}
	#init(props) {
		this.#Renderer = props.Renderer;
		this.#superdoc = props.superdoc;
		this.#enabled = props.enabled;
		this.#onChange = props.onChange;
		this.#onSetData = props.onSetData;
		this.#onEnabledChange = props.onEnabledChange;
	}
	register(type, items) {
		this.#registry.set(type, items);
	}
	getType(type) {
		return this.#registry.get(type);
	}
	setTool(tool) {
		this.#currentTool = tool;
		this.#pages.forEach((page) => page.setTool(tool));
		this.emit("tool", tool);
	}
	getTool() {
		return this.#currentTool;
	}
	setEnabled(enabled) {
		this.#enabled = enabled;
		this.#pages.forEach((page) => page.setEnabled(this.#enabled));
		this.emit("enabled", this.#enabled);
		if (this.#onEnabledChange) this.#onEnabledChange(this.#enabled);
	}
	isEnabled() {
		return this.#enabled;
	}
	setOpacity(opacity) {
		const value = opacity;
		this.#opacity = Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 1;
		this.emit("opacity", this.#opacity);
	}
	getOpacity() {
		return this.#opacity;
	}
	getPages() {
		return Array.from(this.#pages.values());
	}
	rerender() {
		this.#pages.forEach((page) => page.render());
	}
	setPageSize(pageIndex, size) {
		this.#createPage(pageIndex).setSize(size);
	}
	#createPage(pageIndex) {
		const existing = this.#pages.get(pageIndex);
		if (existing) return existing;
		const page = new WhiteboardPage({
			Renderer: this.#Renderer,
			enabled: this.#enabled,
			pageIndex,
			onChange: () => {
				this.#emitChange();
			},
			onToolChange: (tool) => {
				this.setTool(tool);
			}
		});
		page.setTool(this.#currentTool);
		page.setEnabled(this.#enabled);
		this.#pages.set(pageIndex, page);
		return page;
	}
	getPage(pageIndex) {
		return this.#pages.get(pageIndex);
	}
	getWhiteboardData() {
		const pages = {};
		const pageSizes = {};
		for (const page of this.#pages.values()) {
			pages[page.pageIndex] = page.toJSON();
			if (page.size) pageSizes[page.pageIndex] = {
				width: page.size.width,
				height: page.size.height,
				originalWidth: page.originalSize?.width ?? null,
				originalHeight: page.originalSize?.height ?? null
			};
		}
		return {
			pages,
			meta: { pageSizes },
			version: 1
		};
	}
	setWhiteboardData(json) {
		this.#pages.clear();
		const pages = json?.pages || {};
		Object.keys(pages).forEach((key) => {
			const parsedIndex = Number(key);
			const pageIndex = Number.isNaN(parsedIndex) ? key : parsedIndex;
			this.#createPage(pageIndex).applyData(pages[key]);
		});
		this.emit("setData", this.getPages());
		if (this.#onSetData) this.#onSetData(this.getPages());
		this.#emitChange();
	}
	#emitChange() {
		const data = this.getWhiteboardData();
		this.emit("change", data);
		if (this.#onChange) this.#onChange(data);
	}
};
require_jszip.init_dist$1();
var PI_OVER_180 = Math.PI / 180;
function detectBrowser() {
	return typeof window !== "undefined" && ({}.toString.call(window) === "[object Window]" || {}.toString.call(window) === "[object global]");
}
const glob = typeof require_jszip.global !== "undefined" ? require_jszip.global : typeof window !== "undefined" ? window : typeof WorkerGlobalScope !== "undefined" ? self : {};
const Konva$2 = {
	_global: glob,
	version: "10.2.0",
	isBrowser: detectBrowser(),
	isUnminified: /param/.test(function(param) {}.toString()),
	dblClickWindow: 400,
	getAngle(angle) {
		return Konva$2.angleDeg ? angle * PI_OVER_180 : angle;
	},
	enableTrace: false,
	pointerEventsEnabled: true,
	autoDrawEnabled: true,
	hitOnDragEnabled: false,
	capturePointerEventsEnabled: false,
	_mouseListenClick: false,
	_touchListenClick: false,
	_pointerListenClick: false,
	_mouseInDblClickWindow: false,
	_touchInDblClickWindow: false,
	_pointerInDblClickWindow: false,
	_mouseDblClickPointerId: null,
	_touchDblClickPointerId: null,
	_pointerDblClickPointerId: null,
	_renderBackend: "web",
	legacyTextRendering: false,
	pixelRatio: typeof window !== "undefined" && window.devicePixelRatio || 1,
	dragDistance: 3,
	angleDeg: true,
	showWarnings: true,
	dragButtons: [0, 1],
	isDragging() {
		return Konva$2["DD"].isDragging;
	},
	isTransforming() {
		var _a, _b;
		return (_b = (_a = Konva$2["Transformer"]) === null || _a === void 0 ? void 0 : _a.isTransforming()) !== null && _b !== void 0 ? _b : false;
	},
	isDragReady() {
		return !!Konva$2["DD"].node;
	},
	releaseCanvasOnDestroy: true,
	document: glob.document,
	_injectGlobal(Konva$3) {
		if (typeof glob.Konva !== "undefined") console.error("Several Konva instances detected. It is not recommended to use multiple Konva instances in the same environment.");
		glob.Konva = Konva$3;
	}
};
const _registerNode = (NodeClass) => {
	Konva$2[NodeClass.prototype.getClassName()] = NodeClass;
};
Konva$2._injectGlobal(Konva$2);
var NODE_ERROR = `Konva.js unsupported environment.

Looks like you are trying to use Konva.js in Node.js environment. because "document" object is undefined.

To use Konva.js in Node.js environment, you need to use the "canvas-backend" or "skia-backend" module.

bash: npm install canvas
js: import "konva/canvas-backend";

or

bash: npm install skia-canvas
js: import "konva/skia-backend";
`;
var ensureBrowser = () => {
	if (typeof document === "undefined") throw new Error(NODE_ERROR);
};
var Transform = class Transform {
	constructor(m = [
		1,
		0,
		0,
		1,
		0,
		0
	]) {
		this.dirty = false;
		this.m = m && m.slice() || [
			1,
			0,
			0,
			1,
			0,
			0
		];
	}
	reset() {
		this.m[0] = 1;
		this.m[1] = 0;
		this.m[2] = 0;
		this.m[3] = 1;
		this.m[4] = 0;
		this.m[5] = 0;
	}
	copy() {
		return new Transform(this.m);
	}
	copyInto(tr) {
		tr.m[0] = this.m[0];
		tr.m[1] = this.m[1];
		tr.m[2] = this.m[2];
		tr.m[3] = this.m[3];
		tr.m[4] = this.m[4];
		tr.m[5] = this.m[5];
	}
	point(point) {
		const m = this.m;
		return {
			x: m[0] * point.x + m[2] * point.y + m[4],
			y: m[1] * point.x + m[3] * point.y + m[5]
		};
	}
	translate(x, y) {
		this.m[4] += this.m[0] * x + this.m[2] * y;
		this.m[5] += this.m[1] * x + this.m[3] * y;
		return this;
	}
	scale(sx, sy) {
		this.m[0] *= sx;
		this.m[1] *= sx;
		this.m[2] *= sy;
		this.m[3] *= sy;
		return this;
	}
	rotate(rad) {
		const c = Math.cos(rad);
		const s = Math.sin(rad);
		const m11 = this.m[0] * c + this.m[2] * s;
		const m12 = this.m[1] * c + this.m[3] * s;
		const m21 = this.m[0] * -s + this.m[2] * c;
		const m22 = this.m[1] * -s + this.m[3] * c;
		this.m[0] = m11;
		this.m[1] = m12;
		this.m[2] = m21;
		this.m[3] = m22;
		return this;
	}
	getTranslation() {
		return {
			x: this.m[4],
			y: this.m[5]
		};
	}
	skew(sx, sy) {
		const m11 = this.m[0] + this.m[2] * sy;
		const m12 = this.m[1] + this.m[3] * sy;
		const m21 = this.m[2] + this.m[0] * sx;
		const m22 = this.m[3] + this.m[1] * sx;
		this.m[0] = m11;
		this.m[1] = m12;
		this.m[2] = m21;
		this.m[3] = m22;
		return this;
	}
	multiply(matrix) {
		const m11 = this.m[0] * matrix.m[0] + this.m[2] * matrix.m[1];
		const m12 = this.m[1] * matrix.m[0] + this.m[3] * matrix.m[1];
		const m21 = this.m[0] * matrix.m[2] + this.m[2] * matrix.m[3];
		const m22 = this.m[1] * matrix.m[2] + this.m[3] * matrix.m[3];
		const dx = this.m[0] * matrix.m[4] + this.m[2] * matrix.m[5] + this.m[4];
		const dy = this.m[1] * matrix.m[4] + this.m[3] * matrix.m[5] + this.m[5];
		this.m[0] = m11;
		this.m[1] = m12;
		this.m[2] = m21;
		this.m[3] = m22;
		this.m[4] = dx;
		this.m[5] = dy;
		return this;
	}
	invert() {
		const d = 1 / (this.m[0] * this.m[3] - this.m[1] * this.m[2]);
		const m0 = this.m[3] * d;
		const m1 = -this.m[1] * d;
		const m2 = -this.m[2] * d;
		const m3 = this.m[0] * d;
		const m4 = d * (this.m[2] * this.m[5] - this.m[3] * this.m[4]);
		const m5 = d * (this.m[1] * this.m[4] - this.m[0] * this.m[5]);
		this.m[0] = m0;
		this.m[1] = m1;
		this.m[2] = m2;
		this.m[3] = m3;
		this.m[4] = m4;
		this.m[5] = m5;
		return this;
	}
	getMatrix() {
		return this.m;
	}
	decompose() {
		const a = this.m[0];
		const b = this.m[1];
		const c = this.m[2];
		const d = this.m[3];
		const e = this.m[4];
		const f = this.m[5];
		const delta = a * d - b * c;
		const result = {
			x: e,
			y: f,
			rotation: 0,
			scaleX: 0,
			scaleY: 0,
			skewX: 0,
			skewY: 0
		};
		if (a != 0 || b != 0) {
			const r = Math.sqrt(a * a + b * b);
			result.rotation = b > 0 ? Math.acos(a / r) : -Math.acos(a / r);
			result.scaleX = r;
			result.scaleY = delta / r;
			result.skewX = (a * c + b * d) / delta;
			result.skewY = 0;
		} else if (c != 0 || d != 0) {
			const s = Math.sqrt(c * c + d * d);
			result.rotation = Math.PI / 2 - (d > 0 ? Math.acos(-c / s) : -Math.acos(c / s));
			result.scaleX = delta / s;
			result.scaleY = s;
			result.skewX = 0;
			result.skewY = (a * c + b * d) / delta;
		}
		result.rotation = Util._getRotation(result.rotation);
		return result;
	}
};
var OBJECT_ARRAY = "[object Array]", OBJECT_NUMBER = "[object Number]", OBJECT_STRING = "[object String]", OBJECT_BOOLEAN = "[object Boolean]", PI_OVER_DEG180 = Math.PI / 180, DEG180_OVER_PI = 180 / Math.PI, HASH = "#", EMPTY_STRING$1 = "", ZERO = "0", KONVA_WARNING = "Konva warning: ", KONVA_ERROR = "Konva error: ", RGB_PAREN = "rgb(", COLORS = {
	aliceblue: [
		240,
		248,
		255
	],
	antiquewhite: [
		250,
		235,
		215
	],
	aqua: [
		0,
		255,
		255
	],
	aquamarine: [
		127,
		255,
		212
	],
	azure: [
		240,
		255,
		255
	],
	beige: [
		245,
		245,
		220
	],
	bisque: [
		255,
		228,
		196
	],
	black: [
		0,
		0,
		0
	],
	blanchedalmond: [
		255,
		235,
		205
	],
	blue: [
		0,
		0,
		255
	],
	blueviolet: [
		138,
		43,
		226
	],
	brown: [
		165,
		42,
		42
	],
	burlywood: [
		222,
		184,
		135
	],
	cadetblue: [
		95,
		158,
		160
	],
	chartreuse: [
		127,
		255,
		0
	],
	chocolate: [
		210,
		105,
		30
	],
	coral: [
		255,
		127,
		80
	],
	cornflowerblue: [
		100,
		149,
		237
	],
	cornsilk: [
		255,
		248,
		220
	],
	crimson: [
		220,
		20,
		60
	],
	cyan: [
		0,
		255,
		255
	],
	darkblue: [
		0,
		0,
		139
	],
	darkcyan: [
		0,
		139,
		139
	],
	darkgoldenrod: [
		184,
		132,
		11
	],
	darkgray: [
		169,
		169,
		169
	],
	darkgreen: [
		0,
		100,
		0
	],
	darkgrey: [
		169,
		169,
		169
	],
	darkkhaki: [
		189,
		183,
		107
	],
	darkmagenta: [
		139,
		0,
		139
	],
	darkolivegreen: [
		85,
		107,
		47
	],
	darkorange: [
		255,
		140,
		0
	],
	darkorchid: [
		153,
		50,
		204
	],
	darkred: [
		139,
		0,
		0
	],
	darksalmon: [
		233,
		150,
		122
	],
	darkseagreen: [
		143,
		188,
		143
	],
	darkslateblue: [
		72,
		61,
		139
	],
	darkslategray: [
		47,
		79,
		79
	],
	darkslategrey: [
		47,
		79,
		79
	],
	darkturquoise: [
		0,
		206,
		209
	],
	darkviolet: [
		148,
		0,
		211
	],
	deeppink: [
		255,
		20,
		147
	],
	deepskyblue: [
		0,
		191,
		255
	],
	dimgray: [
		105,
		105,
		105
	],
	dimgrey: [
		105,
		105,
		105
	],
	dodgerblue: [
		30,
		144,
		255
	],
	firebrick: [
		178,
		34,
		34
	],
	floralwhite: [
		255,
		255,
		240
	],
	forestgreen: [
		34,
		139,
		34
	],
	fuchsia: [
		255,
		0,
		255
	],
	gainsboro: [
		220,
		220,
		220
	],
	ghostwhite: [
		248,
		248,
		255
	],
	gold: [
		255,
		215,
		0
	],
	goldenrod: [
		218,
		165,
		32
	],
	gray: [
		128,
		128,
		128
	],
	green: [
		0,
		128,
		0
	],
	greenyellow: [
		173,
		255,
		47
	],
	grey: [
		128,
		128,
		128
	],
	honeydew: [
		240,
		255,
		240
	],
	hotpink: [
		255,
		105,
		180
	],
	indianred: [
		205,
		92,
		92
	],
	indigo: [
		75,
		0,
		130
	],
	ivory: [
		255,
		255,
		240
	],
	khaki: [
		240,
		230,
		140
	],
	lavender: [
		230,
		230,
		250
	],
	lavenderblush: [
		255,
		240,
		245
	],
	lawngreen: [
		124,
		252,
		0
	],
	lemonchiffon: [
		255,
		250,
		205
	],
	lightblue: [
		173,
		216,
		230
	],
	lightcoral: [
		240,
		128,
		128
	],
	lightcyan: [
		224,
		255,
		255
	],
	lightgoldenrodyellow: [
		250,
		250,
		210
	],
	lightgray: [
		211,
		211,
		211
	],
	lightgreen: [
		144,
		238,
		144
	],
	lightgrey: [
		211,
		211,
		211
	],
	lightpink: [
		255,
		182,
		193
	],
	lightsalmon: [
		255,
		160,
		122
	],
	lightseagreen: [
		32,
		178,
		170
	],
	lightskyblue: [
		135,
		206,
		250
	],
	lightslategray: [
		119,
		136,
		153
	],
	lightslategrey: [
		119,
		136,
		153
	],
	lightsteelblue: [
		176,
		196,
		222
	],
	lightyellow: [
		255,
		255,
		224
	],
	lime: [
		0,
		255,
		0
	],
	limegreen: [
		50,
		205,
		50
	],
	linen: [
		250,
		240,
		230
	],
	magenta: [
		255,
		0,
		255
	],
	maroon: [
		128,
		0,
		0
	],
	mediumaquamarine: [
		102,
		205,
		170
	],
	mediumblue: [
		0,
		0,
		205
	],
	mediumorchid: [
		186,
		85,
		211
	],
	mediumpurple: [
		147,
		112,
		219
	],
	mediumseagreen: [
		60,
		179,
		113
	],
	mediumslateblue: [
		123,
		104,
		238
	],
	mediumspringgreen: [
		0,
		250,
		154
	],
	mediumturquoise: [
		72,
		209,
		204
	],
	mediumvioletred: [
		199,
		21,
		133
	],
	midnightblue: [
		25,
		25,
		112
	],
	mintcream: [
		245,
		255,
		250
	],
	mistyrose: [
		255,
		228,
		225
	],
	moccasin: [
		255,
		228,
		181
	],
	navajowhite: [
		255,
		222,
		173
	],
	navy: [
		0,
		0,
		128
	],
	oldlace: [
		253,
		245,
		230
	],
	olive: [
		128,
		128,
		0
	],
	olivedrab: [
		107,
		142,
		35
	],
	orange: [
		255,
		165,
		0
	],
	orangered: [
		255,
		69,
		0
	],
	orchid: [
		218,
		112,
		214
	],
	palegoldenrod: [
		238,
		232,
		170
	],
	palegreen: [
		152,
		251,
		152
	],
	paleturquoise: [
		175,
		238,
		238
	],
	palevioletred: [
		219,
		112,
		147
	],
	papayawhip: [
		255,
		239,
		213
	],
	peachpuff: [
		255,
		218,
		185
	],
	peru: [
		205,
		133,
		63
	],
	pink: [
		255,
		192,
		203
	],
	plum: [
		221,
		160,
		203
	],
	powderblue: [
		176,
		224,
		230
	],
	purple: [
		128,
		0,
		128
	],
	rebeccapurple: [
		102,
		51,
		153
	],
	red: [
		255,
		0,
		0
	],
	rosybrown: [
		188,
		143,
		143
	],
	royalblue: [
		65,
		105,
		225
	],
	saddlebrown: [
		139,
		69,
		19
	],
	salmon: [
		250,
		128,
		114
	],
	sandybrown: [
		244,
		164,
		96
	],
	seagreen: [
		46,
		139,
		87
	],
	seashell: [
		255,
		245,
		238
	],
	sienna: [
		160,
		82,
		45
	],
	silver: [
		192,
		192,
		192
	],
	skyblue: [
		135,
		206,
		235
	],
	slateblue: [
		106,
		90,
		205
	],
	slategray: [
		119,
		128,
		144
	],
	slategrey: [
		119,
		128,
		144
	],
	snow: [
		255,
		255,
		250
	],
	springgreen: [
		0,
		255,
		127
	],
	steelblue: [
		70,
		130,
		180
	],
	tan: [
		210,
		180,
		140
	],
	teal: [
		0,
		128,
		128
	],
	thistle: [
		216,
		191,
		216
	],
	transparent: [
		255,
		255,
		255,
		0
	],
	tomato: [
		255,
		99,
		71
	],
	turquoise: [
		64,
		224,
		208
	],
	violet: [
		238,
		130,
		238
	],
	wheat: [
		245,
		222,
		179
	],
	white: [
		255,
		255,
		255
	],
	whitesmoke: [
		245,
		245,
		245
	],
	yellow: [
		255,
		255,
		0
	],
	yellowgreen: [
		154,
		205,
		5
	]
}, RGB_REGEX = /rgb\((\d{1,3}),(\d{1,3}),(\d{1,3})\)/;
var animQueue = [];
var _isCanvasFarblingActive = null;
var req = typeof requestAnimationFrame !== "undefined" && requestAnimationFrame || function(f) {
	setTimeout(f, 16);
};
const Util = {
	_isElement(obj) {
		return !!(obj && obj.nodeType == 1);
	},
	_isFunction(obj) {
		return !!(obj && obj.constructor && obj.call && obj.apply);
	},
	_isPlainObject(obj) {
		return !!obj && obj.constructor === Object;
	},
	_isArray(obj) {
		return Object.prototype.toString.call(obj) === OBJECT_ARRAY;
	},
	_isNumber(obj) {
		return Object.prototype.toString.call(obj) === OBJECT_NUMBER && !isNaN(obj) && isFinite(obj);
	},
	_isString(obj) {
		return Object.prototype.toString.call(obj) === OBJECT_STRING;
	},
	_isBoolean(obj) {
		return Object.prototype.toString.call(obj) === OBJECT_BOOLEAN;
	},
	isObject(val) {
		return val instanceof Object;
	},
	isValidSelector(selector) {
		if (typeof selector !== "string") return false;
		const firstChar = selector[0];
		return firstChar === "#" || firstChar === "." || firstChar === firstChar.toUpperCase();
	},
	_sign(number) {
		if (number === 0) return 1;
		if (number > 0) return 1;
		else return -1;
	},
	requestAnimFrame(callback) {
		animQueue.push(callback);
		if (animQueue.length === 1) req(function() {
			const queue = animQueue;
			animQueue = [];
			queue.forEach(function(cb) {
				cb();
			});
		});
	},
	createCanvasElement() {
		ensureBrowser();
		const canvas = document.createElement("canvas");
		try {
			canvas.style = canvas.style || {};
		} catch (e) {}
		return canvas;
	},
	createImageElement() {
		ensureBrowser();
		return document.createElement("img");
	},
	_isInDocument(el) {
		while (el = el.parentNode) if (el == document) return true;
		return false;
	},
	_urlToImage(url, callback) {
		const imageObj = Util.createImageElement();
		imageObj.onload = function() {
			callback(imageObj);
		};
		imageObj.src = url;
	},
	_rgbToHex(r, g, b) {
		return ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
	},
	_hexToRgb(hex) {
		hex = hex.replace(HASH, EMPTY_STRING$1);
		const bigint = parseInt(hex, 16);
		return {
			r: bigint >> 16 & 255,
			g: bigint >> 8 & 255,
			b: bigint & 255
		};
	},
	getRandomColor() {
		let randColor = (Math.random() * 16777215 << 0).toString(16);
		while (randColor.length < 6) randColor = ZERO + randColor;
		return HASH + randColor;
	},
	isCanvasFarblingActive() {
		if (_isCanvasFarblingActive !== null) return _isCanvasFarblingActive;
		if (typeof document === "undefined") {
			_isCanvasFarblingActive = false;
			return false;
		}
		const c = this.createCanvasElement();
		c.width = 10;
		c.height = 10;
		const ctx = c.getContext("2d", { willReadFrequently: true });
		ctx.clearRect(0, 0, 10, 10);
		ctx.fillStyle = "#282828";
		ctx.fillRect(0, 0, 10, 10);
		const d = ctx.getImageData(0, 0, 10, 10).data;
		let isFarbling = false;
		for (let i = 0; i < 100; i++) if (d[i * 4] !== 40 || d[i * 4 + 1] !== 40 || d[i * 4 + 2] !== 40 || d[i * 4 + 3] !== 255) {
			isFarbling = true;
			break;
		}
		_isCanvasFarblingActive = isFarbling;
		this.releaseCanvas(c);
		return _isCanvasFarblingActive;
	},
	getHitColor() {
		const color = this.getRandomColor();
		return this.isCanvasFarblingActive() ? this.getSnappedHexColor(color) : color;
	},
	getHitColorKey(r, g, b) {
		if (this.isCanvasFarblingActive()) {
			r = Math.round(r / 5) * 5;
			g = Math.round(g / 5) * 5;
			b = Math.round(b / 5) * 5;
		}
		return HASH + this._rgbToHex(r, g, b);
	},
	getSnappedHexColor(hex) {
		const rgb = this._hexToRgb(hex);
		return HASH + this._rgbToHex(Math.round(rgb.r / 5) * 5, Math.round(rgb.g / 5) * 5, Math.round(rgb.b / 5) * 5);
	},
	getRGB(color) {
		let rgb;
		if (color in COLORS) {
			rgb = COLORS[color];
			return {
				r: rgb[0],
				g: rgb[1],
				b: rgb[2]
			};
		} else if (color[0] === HASH) return this._hexToRgb(color.substring(1));
		else if (color.substr(0, 4) === RGB_PAREN) {
			rgb = RGB_REGEX.exec(color.replace(/ /g, ""));
			return {
				r: parseInt(rgb[1], 10),
				g: parseInt(rgb[2], 10),
				b: parseInt(rgb[3], 10)
			};
		} else return {
			r: 0,
			g: 0,
			b: 0
		};
	},
	colorToRGBA(str) {
		str = str || "black";
		return Util._namedColorToRBA(str) || Util._hex3ColorToRGBA(str) || Util._hex4ColorToRGBA(str) || Util._hex6ColorToRGBA(str) || Util._hex8ColorToRGBA(str) || Util._rgbColorToRGBA(str) || Util._rgbaColorToRGBA(str) || Util._hslColorToRGBA(str);
	},
	_namedColorToRBA(str) {
		const c = COLORS[str.toLowerCase()];
		if (!c) return null;
		return {
			r: c[0],
			g: c[1],
			b: c[2],
			a: 1
		};
	},
	_rgbColorToRGBA(str) {
		if (str.indexOf("rgb(") === 0) {
			str = str.match(/rgb\(([^)]+)\)/)[1];
			const parts = str.split(/ *, */).map(Number);
			return {
				r: parts[0],
				g: parts[1],
				b: parts[2],
				a: 1
			};
		}
	},
	_rgbaColorToRGBA(str) {
		if (str.indexOf("rgba(") === 0) {
			str = str.match(/rgba\(([^)]+)\)/)[1];
			const parts = str.split(/ *, */).map((n, index) => {
				if (n.slice(-1) === "%") return index === 3 ? parseInt(n) / 100 : parseInt(n) / 100 * 255;
				return Number(n);
			});
			return {
				r: parts[0],
				g: parts[1],
				b: parts[2],
				a: parts[3]
			};
		}
	},
	_hex8ColorToRGBA(str) {
		if (str[0] === "#" && str.length === 9) return {
			r: parseInt(str.slice(1, 3), 16),
			g: parseInt(str.slice(3, 5), 16),
			b: parseInt(str.slice(5, 7), 16),
			a: parseInt(str.slice(7, 9), 16) / 255
		};
	},
	_hex6ColorToRGBA(str) {
		if (str[0] === "#" && str.length === 7) return {
			r: parseInt(str.slice(1, 3), 16),
			g: parseInt(str.slice(3, 5), 16),
			b: parseInt(str.slice(5, 7), 16),
			a: 1
		};
	},
	_hex4ColorToRGBA(str) {
		if (str[0] === "#" && str.length === 5) return {
			r: parseInt(str[1] + str[1], 16),
			g: parseInt(str[2] + str[2], 16),
			b: parseInt(str[3] + str[3], 16),
			a: parseInt(str[4] + str[4], 16) / 255
		};
	},
	_hex3ColorToRGBA(str) {
		if (str[0] === "#" && str.length === 4) return {
			r: parseInt(str[1] + str[1], 16),
			g: parseInt(str[2] + str[2], 16),
			b: parseInt(str[3] + str[3], 16),
			a: 1
		};
	},
	_hslColorToRGBA(str) {
		if (/hsl\((\d+),\s*([\d.]+)%,\s*([\d.]+)%\)/g.test(str)) {
			const [_, ...hsl] = /hsl\((\d+),\s*([\d.]+)%,\s*([\d.]+)%\)/g.exec(str);
			const h = Number(hsl[0]) / 360;
			const s = Number(hsl[1]) / 100;
			const l = Number(hsl[2]) / 100;
			let t2;
			let t3;
			let val;
			if (s === 0) {
				val = l * 255;
				return {
					r: Math.round(val),
					g: Math.round(val),
					b: Math.round(val),
					a: 1
				};
			}
			if (l < .5) t2 = l * (1 + s);
			else t2 = l + s - l * s;
			const t1 = 2 * l - t2;
			const rgb = [
				0,
				0,
				0
			];
			for (let i = 0; i < 3; i++) {
				t3 = h + 1 / 3 * -(i - 1);
				if (t3 < 0) t3++;
				if (t3 > 1) t3--;
				if (6 * t3 < 1) val = t1 + (t2 - t1) * 6 * t3;
				else if (2 * t3 < 1) val = t2;
				else if (3 * t3 < 2) val = t1 + (t2 - t1) * (2 / 3 - t3) * 6;
				else val = t1;
				rgb[i] = val * 255;
			}
			return {
				r: Math.round(rgb[0]),
				g: Math.round(rgb[1]),
				b: Math.round(rgb[2]),
				a: 1
			};
		}
	},
	haveIntersection(r1, r2) {
		return !(r2.x > r1.x + r1.width || r2.x + r2.width < r1.x || r2.y > r1.y + r1.height || r2.y + r2.height < r1.y);
	},
	cloneObject(obj) {
		const retObj = {};
		for (const key in obj) if (this._isPlainObject(obj[key])) retObj[key] = this.cloneObject(obj[key]);
		else if (this._isArray(obj[key])) retObj[key] = this.cloneArray(obj[key]);
		else retObj[key] = obj[key];
		return retObj;
	},
	cloneArray(arr) {
		return arr.slice(0);
	},
	degToRad(deg) {
		return deg * PI_OVER_DEG180;
	},
	radToDeg(rad) {
		return rad * DEG180_OVER_PI;
	},
	_degToRad(deg) {
		Util.warn("Util._degToRad is removed. Please use public Util.degToRad instead.");
		return Util.degToRad(deg);
	},
	_radToDeg(rad) {
		Util.warn("Util._radToDeg is removed. Please use public Util.radToDeg instead.");
		return Util.radToDeg(rad);
	},
	_getRotation(radians) {
		return Konva$2.angleDeg ? Util.radToDeg(radians) : radians;
	},
	_capitalize(str) {
		return str.charAt(0).toUpperCase() + str.slice(1);
	},
	throw(str) {
		throw new Error(KONVA_ERROR + str);
	},
	error(str) {
		console.error(KONVA_ERROR + str);
	},
	warn(str) {
		if (!Konva$2.showWarnings) return;
		console.warn(KONVA_WARNING + str);
	},
	each(obj, func) {
		for (const key in obj) func(key, obj[key]);
	},
	_inRange(val, left, right) {
		return left <= val && val < right;
	},
	_getProjectionToSegment(x1, y1, x2, y2, x3, y3) {
		let x, y, dist;
		const pd2 = (x1 - x2) * (x1 - x2) + (y1 - y2) * (y1 - y2);
		if (pd2 == 0) {
			x = x1;
			y = y1;
			dist = (x3 - x2) * (x3 - x2) + (y3 - y2) * (y3 - y2);
		} else {
			const u = ((x3 - x1) * (x2 - x1) + (y3 - y1) * (y2 - y1)) / pd2;
			if (u < 0) {
				x = x1;
				y = y1;
				dist = (x1 - x3) * (x1 - x3) + (y1 - y3) * (y1 - y3);
			} else if (u > 1) {
				x = x2;
				y = y2;
				dist = (x2 - x3) * (x2 - x3) + (y2 - y3) * (y2 - y3);
			} else {
				x = x1 + u * (x2 - x1);
				y = y1 + u * (y2 - y1);
				dist = (x - x3) * (x - x3) + (y - y3) * (y - y3);
			}
		}
		return [
			x,
			y,
			dist
		];
	},
	_getProjectionToLine(pt, line, isClosed) {
		const pc = Util.cloneObject(pt);
		let dist = Number.MAX_VALUE;
		line.forEach(function(p1, i) {
			if (!isClosed && i === line.length - 1) return;
			const p2 = line[(i + 1) % line.length];
			const proj = Util._getProjectionToSegment(p1.x, p1.y, p2.x, p2.y, pt.x, pt.y);
			const px = proj[0], py = proj[1], pdist = proj[2];
			if (pdist < dist) {
				pc.x = px;
				pc.y = py;
				dist = pdist;
			}
		});
		return pc;
	},
	_prepareArrayForTween(startArray, endArray, isClosed) {
		const start = [], end = [];
		if (startArray.length > endArray.length) {
			const temp = endArray;
			endArray = startArray;
			startArray = temp;
		}
		for (let n = 0; n < startArray.length; n += 2) start.push({
			x: startArray[n],
			y: startArray[n + 1]
		});
		for (let n = 0; n < endArray.length; n += 2) end.push({
			x: endArray[n],
			y: endArray[n + 1]
		});
		const newStart = [];
		end.forEach(function(point) {
			const pr = Util._getProjectionToLine(point, start, isClosed);
			newStart.push(pr.x);
			newStart.push(pr.y);
		});
		return newStart;
	},
	_prepareToStringify(obj) {
		let desc;
		obj.visitedByCircularReferenceRemoval = true;
		for (const key in obj) {
			if (!(obj.hasOwnProperty(key) && obj[key] && typeof obj[key] == "object")) continue;
			desc = Object.getOwnPropertyDescriptor(obj, key);
			if (obj[key].visitedByCircularReferenceRemoval || Util._isElement(obj[key])) if (desc.configurable) delete obj[key];
			else return null;
			else if (Util._prepareToStringify(obj[key]) === null) if (desc.configurable) delete obj[key];
			else return null;
		}
		delete obj.visitedByCircularReferenceRemoval;
		return obj;
	},
	_assign(target, source) {
		for (const key in source) target[key] = source[key];
		return target;
	},
	_getFirstPointerId(evt) {
		if (!evt.touches) return evt.pointerId || 999;
		else return evt.changedTouches[0].identifier;
	},
	releaseCanvas(...canvases) {
		if (!Konva$2.releaseCanvasOnDestroy) return;
		canvases.forEach((c) => {
			c.width = 0;
			c.height = 0;
		});
	},
	drawRoundedRectPath(context, width, height, cornerRadius) {
		let xOrigin = width < 0 ? width : 0;
		let yOrigin = height < 0 ? height : 0;
		width = Math.abs(width);
		height = Math.abs(height);
		let topLeft = 0;
		let topRight = 0;
		let bottomLeft = 0;
		let bottomRight = 0;
		if (typeof cornerRadius === "number") topLeft = topRight = bottomLeft = bottomRight = Math.min(cornerRadius, width / 2, height / 2);
		else {
			topLeft = Math.min(cornerRadius[0] || 0, width / 2, height / 2);
			topRight = Math.min(cornerRadius[1] || 0, width / 2, height / 2);
			bottomRight = Math.min(cornerRadius[2] || 0, width / 2, height / 2);
			bottomLeft = Math.min(cornerRadius[3] || 0, width / 2, height / 2);
		}
		context.moveTo(xOrigin + topLeft, yOrigin);
		context.lineTo(xOrigin + width - topRight, yOrigin);
		context.arc(xOrigin + width - topRight, yOrigin + topRight, topRight, Math.PI * 3 / 2, 0, false);
		context.lineTo(xOrigin + width, yOrigin + height - bottomRight);
		context.arc(xOrigin + width - bottomRight, yOrigin + height - bottomRight, bottomRight, 0, Math.PI / 2, false);
		context.lineTo(xOrigin + bottomLeft, yOrigin + height);
		context.arc(xOrigin + bottomLeft, yOrigin + height - bottomLeft, bottomLeft, Math.PI / 2, Math.PI, false);
		context.lineTo(xOrigin, yOrigin + topLeft);
		context.arc(xOrigin + topLeft, yOrigin + topLeft, topLeft, Math.PI, Math.PI * 3 / 2, false);
	},
	drawRoundedPolygonPath(context, points, sides, radius, cornerRadius) {
		radius = Math.abs(radius);
		for (let i = 0; i < sides; i++) {
			const prev = points[(i - 1 + sides) % sides];
			const curr = points[i];
			const next = points[(i + 1) % sides];
			const vec1 = {
				x: curr.x - prev.x,
				y: curr.y - prev.y
			};
			const vec2 = {
				x: next.x - curr.x,
				y: next.y - curr.y
			};
			const len1 = Math.hypot(vec1.x, vec1.y);
			const len2 = Math.hypot(vec2.x, vec2.y);
			let currCornerRadius;
			if (typeof cornerRadius === "number") currCornerRadius = cornerRadius;
			else currCornerRadius = i < cornerRadius.length ? cornerRadius[i] : 0;
			currCornerRadius = radius * Math.cos(Math.PI / sides) * Math.min(1, currCornerRadius / radius * 2);
			const normalVec1 = {
				x: vec1.x / len1,
				y: vec1.y / len1
			};
			const normalVec2 = {
				x: vec2.x / len2,
				y: vec2.y / len2
			};
			const p1 = {
				x: curr.x - normalVec1.x * currCornerRadius,
				y: curr.y - normalVec1.y * currCornerRadius
			};
			const p2 = {
				x: curr.x + normalVec2.x * currCornerRadius,
				y: curr.y + normalVec2.y * currCornerRadius
			};
			if (i === 0) context.moveTo(p1.x, p1.y);
			else context.lineTo(p1.x, p1.y);
			context.arcTo(curr.x, curr.y, p2.x, p2.y, currCornerRadius);
		}
	}
};
function simplifyArray(arr) {
	const retArr = [], len = arr.length, util = Util;
	for (let n = 0; n < len; n++) {
		let val = arr[n];
		if (util._isNumber(val)) val = Math.round(val * 1e3) / 1e3;
		else if (!util._isString(val)) val = val + "";
		retArr.push(val);
	}
	return retArr;
}
var COMMA = ",", OPEN_PAREN = "(", CLOSE_PAREN = ")", OPEN_PAREN_BRACKET = "([", CLOSE_BRACKET_PAREN = "])", SEMICOLON = ";", DOUBLE_PAREN = "()", EQUALS = "=", CONTEXT_METHODS = [
	"arc",
	"arcTo",
	"beginPath",
	"bezierCurveTo",
	"clearRect",
	"clip",
	"closePath",
	"createLinearGradient",
	"createPattern",
	"createRadialGradient",
	"drawImage",
	"ellipse",
	"fill",
	"fillText",
	"getImageData",
	"createImageData",
	"lineTo",
	"moveTo",
	"putImageData",
	"quadraticCurveTo",
	"rect",
	"roundRect",
	"restore",
	"rotate",
	"save",
	"scale",
	"setLineDash",
	"setTransform",
	"stroke",
	"strokeText",
	"transform",
	"translate"
];
var CONTEXT_PROPERTIES = [
	"fillStyle",
	"strokeStyle",
	"shadowColor",
	"shadowBlur",
	"shadowOffsetX",
	"shadowOffsetY",
	"letterSpacing",
	"lineCap",
	"lineDashOffset",
	"lineJoin",
	"lineWidth",
	"miterLimit",
	"direction",
	"font",
	"textAlign",
	"textBaseline",
	"globalAlpha",
	"globalCompositeOperation",
	"imageSmoothingEnabled",
	"filter"
];
var traceArrMax = 100;
var _cssFiltersSupported = null;
function isCSSFiltersSupported() {
	if (_cssFiltersSupported !== null) return _cssFiltersSupported;
	try {
		const ctx = Util.createCanvasElement().getContext("2d");
		if (!ctx) {
			_cssFiltersSupported = false;
			return false;
		}
		return !!ctx && "filter" in ctx;
	} catch (e) {
		_cssFiltersSupported = false;
		return false;
	}
}
var Context = class {
	constructor(canvas) {
		this.canvas = canvas;
		if (Konva$2.enableTrace) {
			this.traceArr = [];
			this._enableTrace();
		}
	}
	fillShape(shape) {
		if (shape.fillEnabled()) this._fill(shape);
	}
	_fill(shape) {}
	strokeShape(shape) {
		if (shape.hasStroke()) this._stroke(shape);
	}
	_stroke(shape) {}
	fillStrokeShape(shape) {
		if (shape.attrs.fillAfterStrokeEnabled) {
			this.strokeShape(shape);
			this.fillShape(shape);
		} else {
			this.fillShape(shape);
			this.strokeShape(shape);
		}
	}
	getTrace(relaxed, rounded) {
		let traceArr = this.traceArr, len = traceArr.length, str = "", n, trace, method, args;
		for (n = 0; n < len; n++) {
			trace = traceArr[n];
			method = trace.method;
			if (method) {
				args = trace.args;
				str += method;
				if (relaxed) str += DOUBLE_PAREN;
				else if (Util._isArray(args[0])) str += OPEN_PAREN_BRACKET + args.join(COMMA) + CLOSE_BRACKET_PAREN;
				else {
					if (rounded) args = args.map((a) => typeof a === "number" ? Math.floor(a) : a);
					str += OPEN_PAREN + args.join(COMMA) + CLOSE_PAREN;
				}
			} else {
				str += trace.property;
				if (!relaxed) str += EQUALS + trace.val;
			}
			str += SEMICOLON;
		}
		return str;
	}
	clearTrace() {
		this.traceArr = [];
	}
	_trace(str) {
		let traceArr = this.traceArr, len;
		traceArr.push(str);
		len = traceArr.length;
		if (len >= traceArrMax) traceArr.shift();
	}
	reset() {
		const pixelRatio = this.getCanvas().getPixelRatio();
		this.setTransform(1 * pixelRatio, 0, 0, 1 * pixelRatio, 0, 0);
	}
	getCanvas() {
		return this.canvas;
	}
	clear(bounds) {
		const canvas = this.getCanvas();
		if (bounds) this.clearRect(bounds.x || 0, bounds.y || 0, bounds.width || 0, bounds.height || 0);
		else this.clearRect(0, 0, canvas.getWidth() / canvas.pixelRatio, canvas.getHeight() / canvas.pixelRatio);
	}
	_applyLineCap(shape) {
		const lineCap = shape.attrs.lineCap;
		if (lineCap) this.setAttr("lineCap", lineCap);
	}
	_applyOpacity(shape) {
		const absOpacity = shape.getAbsoluteOpacity();
		if (absOpacity !== 1) this.setAttr("globalAlpha", absOpacity);
	}
	_applyLineJoin(shape) {
		const lineJoin = shape.attrs.lineJoin;
		if (lineJoin) this.setAttr("lineJoin", lineJoin);
	}
	_applyMiterLimit(shape) {
		const miterLimit = shape.attrs.miterLimit;
		if (miterLimit != null) this.setAttr("miterLimit", miterLimit);
	}
	setAttr(attr, val) {
		this._context[attr] = val;
	}
	arc(x, y, radius, startAngle, endAngle, counterClockwise) {
		this._context.arc(x, y, radius, startAngle, endAngle, counterClockwise);
	}
	arcTo(x1, y1, x2, y2, radius) {
		this._context.arcTo(x1, y1, x2, y2, radius);
	}
	beginPath() {
		this._context.beginPath();
	}
	bezierCurveTo(cp1x, cp1y, cp2x, cp2y, x, y) {
		this._context.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, x, y);
	}
	clearRect(x, y, width, height) {
		this._context.clearRect(x, y, width, height);
	}
	clip(...args) {
		this._context.clip.apply(this._context, args);
	}
	closePath() {
		this._context.closePath();
	}
	createImageData(width, height) {
		const a = arguments;
		if (a.length === 2) return this._context.createImageData(width, height);
		else if (a.length === 1) return this._context.createImageData(width);
	}
	createLinearGradient(x0, y0, x1, y1) {
		return this._context.createLinearGradient(x0, y0, x1, y1);
	}
	createPattern(image, repetition) {
		return this._context.createPattern(image, repetition);
	}
	createRadialGradient(x0, y0, r0, x1, y1, r1) {
		return this._context.createRadialGradient(x0, y0, r0, x1, y1, r1);
	}
	drawImage(image, sx, sy, sWidth, sHeight, dx, dy, dWidth, dHeight) {
		const a = arguments, _context = this._context;
		if (a.length === 3) _context.drawImage(image, sx, sy);
		else if (a.length === 5) _context.drawImage(image, sx, sy, sWidth, sHeight);
		else if (a.length === 9) _context.drawImage(image, sx, sy, sWidth, sHeight, dx, dy, dWidth, dHeight);
	}
	ellipse(x, y, radiusX, radiusY, rotation, startAngle, endAngle, counterclockwise) {
		this._context.ellipse(x, y, radiusX, radiusY, rotation, startAngle, endAngle, counterclockwise);
	}
	isPointInPath(x, y, path, fillRule) {
		if (path) return this._context.isPointInPath(path, x, y, fillRule);
		return this._context.isPointInPath(x, y, fillRule);
	}
	fill(...args) {
		this._context.fill.apply(this._context, args);
	}
	fillRect(x, y, width, height) {
		this._context.fillRect(x, y, width, height);
	}
	strokeRect(x, y, width, height) {
		this._context.strokeRect(x, y, width, height);
	}
	fillText(text, x, y, maxWidth) {
		if (maxWidth) this._context.fillText(text, x, y, maxWidth);
		else this._context.fillText(text, x, y);
	}
	measureText(text) {
		return this._context.measureText(text);
	}
	getImageData(sx, sy, sw, sh) {
		return this._context.getImageData(sx, sy, sw, sh);
	}
	lineTo(x, y) {
		this._context.lineTo(x, y);
	}
	moveTo(x, y) {
		this._context.moveTo(x, y);
	}
	rect(x, y, width, height) {
		this._context.rect(x, y, width, height);
	}
	roundRect(x, y, width, height, radii) {
		this._context.roundRect(x, y, width, height, radii);
	}
	putImageData(imageData, dx, dy) {
		this._context.putImageData(imageData, dx, dy);
	}
	quadraticCurveTo(cpx, cpy, x, y) {
		this._context.quadraticCurveTo(cpx, cpy, x, y);
	}
	restore() {
		this._context.restore();
	}
	rotate(angle) {
		this._context.rotate(angle);
	}
	save() {
		this._context.save();
	}
	scale(x, y) {
		this._context.scale(x, y);
	}
	setLineDash(segments) {
		if (this._context.setLineDash) this._context.setLineDash(segments);
		else if ("mozDash" in this._context) this._context["mozDash"] = segments;
		else if ("webkitLineDash" in this._context) this._context["webkitLineDash"] = segments;
	}
	getLineDash() {
		return this._context.getLineDash();
	}
	setTransform(a, b, c, d, e, f) {
		this._context.setTransform(a, b, c, d, e, f);
	}
	stroke(path2d) {
		if (path2d) this._context.stroke(path2d);
		else this._context.stroke();
	}
	strokeText(text, x, y, maxWidth) {
		this._context.strokeText(text, x, y, maxWidth);
	}
	transform(a, b, c, d, e, f) {
		this._context.transform(a, b, c, d, e, f);
	}
	translate(x, y) {
		this._context.translate(x, y);
	}
	_enableTrace() {
		let that = this, len = CONTEXT_METHODS.length, origSetter = this.setAttr, n, args;
		const func = function(methodName) {
			let origMethod = that[methodName], ret;
			that[methodName] = function() {
				args = simplifyArray(Array.prototype.slice.call(arguments, 0));
				ret = origMethod.apply(that, arguments);
				that._trace({
					method: methodName,
					args
				});
				return ret;
			};
		};
		for (n = 0; n < len; n++) func(CONTEXT_METHODS[n]);
		that.setAttr = function() {
			origSetter.apply(that, arguments);
			const prop = arguments[0];
			let val = arguments[1];
			if (prop === "shadowOffsetX" || prop === "shadowOffsetY" || prop === "shadowBlur") val = val / this.canvas.getPixelRatio();
			that._trace({
				property: prop,
				val
			});
		};
	}
	_applyGlobalCompositeOperation(node) {
		const op = node.attrs.globalCompositeOperation;
		if (!(!op || op === "source-over")) this.setAttr("globalCompositeOperation", op);
	}
};
CONTEXT_PROPERTIES.forEach(function(prop) {
	Object.defineProperty(Context.prototype, prop, {
		get() {
			return this._context[prop];
		},
		set(val) {
			this._context[prop] = val;
		}
	});
});
var SceneContext = class extends Context {
	constructor(canvas, { willReadFrequently = false } = {}) {
		super(canvas);
		this._context = canvas._canvas.getContext("2d", { willReadFrequently });
	}
	_fillColor(shape) {
		const fill = shape.fill();
		this.setAttr("fillStyle", fill);
		shape._fillFunc(this);
	}
	_fillPattern(shape) {
		this.setAttr("fillStyle", shape._getFillPattern());
		shape._fillFunc(this);
	}
	_fillLinearGradient(shape) {
		const grd = shape._getLinearGradient();
		if (grd) {
			this.setAttr("fillStyle", grd);
			shape._fillFunc(this);
		}
	}
	_fillRadialGradient(shape) {
		const grd = shape._getRadialGradient();
		if (grd) {
			this.setAttr("fillStyle", grd);
			shape._fillFunc(this);
		}
	}
	_fill(shape) {
		const hasColor = shape.fill(), fillPriority = shape.getFillPriority();
		if (hasColor && fillPriority === "color") {
			this._fillColor(shape);
			return;
		}
		const hasPattern = shape.getFillPatternImage();
		if (hasPattern && fillPriority === "pattern") {
			this._fillPattern(shape);
			return;
		}
		const hasLinearGradient = shape.getFillLinearGradientColorStops();
		if (hasLinearGradient && fillPriority === "linear-gradient") {
			this._fillLinearGradient(shape);
			return;
		}
		const hasRadialGradient = shape.getFillRadialGradientColorStops();
		if (hasRadialGradient && fillPriority === "radial-gradient") {
			this._fillRadialGradient(shape);
			return;
		}
		if (hasColor) this._fillColor(shape);
		else if (hasPattern) this._fillPattern(shape);
		else if (hasLinearGradient) this._fillLinearGradient(shape);
		else if (hasRadialGradient) this._fillRadialGradient(shape);
	}
	_strokeLinearGradient(shape) {
		const start = shape.getStrokeLinearGradientStartPoint(), end = shape.getStrokeLinearGradientEndPoint(), colorStops = shape.getStrokeLinearGradientColorStops(), grd = this.createLinearGradient(start.x, start.y, end.x, end.y);
		if (colorStops) {
			for (let n = 0; n < colorStops.length; n += 2) grd.addColorStop(colorStops[n], colorStops[n + 1]);
			this.setAttr("strokeStyle", grd);
		}
	}
	_stroke(shape) {
		const dash = shape.dash(), strokeScaleEnabled = shape.getStrokeScaleEnabled();
		if (shape.hasStroke()) {
			if (!strokeScaleEnabled) {
				this.save();
				const pixelRatio = this.getCanvas().getPixelRatio();
				this.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
			}
			this._applyLineCap(shape);
			if (dash && shape.dashEnabled()) {
				this.setLineDash(dash);
				this.setAttr("lineDashOffset", shape.dashOffset());
			}
			this.setAttr("lineWidth", shape.strokeWidth());
			if (!shape.getShadowForStrokeEnabled()) this.setAttr("shadowColor", "rgba(0,0,0,0)");
			if (shape.getStrokeLinearGradientColorStops()) this._strokeLinearGradient(shape);
			else this.setAttr("strokeStyle", shape.stroke());
			shape._strokeFunc(this);
			if (!strokeScaleEnabled) this.restore();
		}
	}
	_applyShadow(shape) {
		var _a, _b, _c;
		const color = (_a = shape.getShadowRGBA()) !== null && _a !== void 0 ? _a : "black", blur = (_b = shape.getShadowBlur()) !== null && _b !== void 0 ? _b : 5, offset = (_c = shape.getShadowOffset()) !== null && _c !== void 0 ? _c : {
			x: 0,
			y: 0
		}, scale = shape.getAbsoluteScale(), ratio = this.canvas.getPixelRatio(), scaleX = scale.x * ratio, scaleY = scale.y * ratio;
		this.setAttr("shadowColor", color);
		this.setAttr("shadowBlur", blur * Math.min(Math.abs(scaleX), Math.abs(scaleY)));
		this.setAttr("shadowOffsetX", offset.x * scaleX);
		this.setAttr("shadowOffsetY", offset.y * scaleY);
	}
};
var HitContext = class extends Context {
	constructor(canvas) {
		super(canvas);
		this._context = canvas._canvas.getContext("2d", { willReadFrequently: true });
	}
	_fill(shape) {
		this.save();
		this.setAttr("fillStyle", shape.colorKey);
		shape._fillFuncHit(this);
		this.restore();
	}
	strokeShape(shape) {
		if (shape.hasHitStroke()) this._stroke(shape);
	}
	_stroke(shape) {
		if (shape.hasHitStroke()) {
			const strokeScaleEnabled = shape.getStrokeScaleEnabled();
			if (!strokeScaleEnabled) {
				this.save();
				const pixelRatio = this.getCanvas().getPixelRatio();
				this.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
			}
			this._applyLineCap(shape);
			const hitStrokeWidth = shape.hitStrokeWidth();
			const strokeWidth = hitStrokeWidth === "auto" ? shape.strokeWidth() : hitStrokeWidth;
			this.setAttr("lineWidth", strokeWidth);
			this.setAttr("strokeStyle", shape.colorKey);
			shape._strokeFuncHit(this);
			if (!strokeScaleEnabled) this.restore();
		}
	}
};
var _pixelRatio;
function getDevicePixelRatio() {
	if (_pixelRatio) return _pixelRatio;
	const canvas = Util.createCanvasElement();
	const context = canvas.getContext("2d");
	_pixelRatio = (function() {
		return (Konva$2._global.devicePixelRatio || 1) / (context.webkitBackingStorePixelRatio || context.mozBackingStorePixelRatio || context.msBackingStorePixelRatio || context.oBackingStorePixelRatio || context.backingStorePixelRatio || 1);
	})();
	Util.releaseCanvas(canvas);
	return _pixelRatio;
}
var Canvas = class {
	constructor(config) {
		this.pixelRatio = 1;
		this.width = 0;
		this.height = 0;
		this.isCache = false;
		this.pixelRatio = (config || {}).pixelRatio || Konva$2.pixelRatio || getDevicePixelRatio();
		this._canvas = Util.createCanvasElement();
		this._canvas.style.padding = "0";
		this._canvas.style.margin = "0";
		this._canvas.style.border = "0";
		this._canvas.style.background = "transparent";
		this._canvas.style.position = "absolute";
		this._canvas.style.top = "0";
		this._canvas.style.left = "0";
	}
	getContext() {
		return this.context;
	}
	getPixelRatio() {
		return this.pixelRatio;
	}
	setPixelRatio(pixelRatio) {
		const previousRatio = this.pixelRatio;
		this.pixelRatio = pixelRatio;
		this.setSize(this.getWidth() / previousRatio, this.getHeight() / previousRatio);
	}
	setWidth(width) {
		this.width = this._canvas.width = width * this.pixelRatio;
		this._canvas.style.width = width + "px";
		const pixelRatio = this.pixelRatio;
		this.getContext()._context.scale(pixelRatio, pixelRatio);
	}
	setHeight(height) {
		this.height = this._canvas.height = height * this.pixelRatio;
		this._canvas.style.height = height + "px";
		const pixelRatio = this.pixelRatio;
		this.getContext()._context.scale(pixelRatio, pixelRatio);
	}
	getWidth() {
		return this.width;
	}
	getHeight() {
		return this.height;
	}
	setSize(width, height) {
		this.setWidth(width || 0);
		this.setHeight(height || 0);
	}
	toDataURL(mimeType, quality) {
		try {
			return this._canvas.toDataURL(mimeType, quality);
		} catch (e) {
			try {
				return this._canvas.toDataURL();
			} catch (err) {
				Util.error("Unable to get data URL. " + err.message + " For more info read https://konvajs.org/docs/posts/Tainted_Canvas.html.");
				return "";
			}
		}
	}
};
var SceneCanvas = class extends Canvas {
	constructor(config = {
		width: 0,
		height: 0,
		willReadFrequently: false
	}) {
		super(config);
		this.context = new SceneContext(this, { willReadFrequently: config.willReadFrequently });
		this.setSize(config.width, config.height);
	}
};
var HitCanvas = class extends Canvas {
	constructor(config = {
		width: 0,
		height: 0
	}) {
		super(config);
		this.hitCanvas = true;
		this.context = new HitContext(this);
		this.setSize(config.width, config.height);
	}
};
const DD = {
	get isDragging() {
		let flag = false;
		DD._dragElements.forEach((elem) => {
			if (elem.dragStatus === "dragging") flag = true;
		});
		return flag;
	},
	justDragged: false,
	get node() {
		let node;
		DD._dragElements.forEach((elem) => {
			node = elem.node;
		});
		return node;
	},
	_dragElements: /* @__PURE__ */ new Map(),
	_drag(evt) {
		const nodesToFireEvents = [];
		DD._dragElements.forEach((elem, key) => {
			const { node } = elem;
			const stage = node.getStage();
			stage.setPointersPositions(evt);
			if (elem.pointerId === void 0) elem.pointerId = Util._getFirstPointerId(evt);
			const pos = stage._changedPointerPositions.find((pos$1) => pos$1.id === elem.pointerId);
			if (!pos) return;
			if (elem.dragStatus !== "dragging") {
				const dragDistance = node.dragDistance();
				if (Math.max(Math.abs(pos.x - elem.startPointerPos.x), Math.abs(pos.y - elem.startPointerPos.y)) < dragDistance) return;
				node.startDrag({ evt });
				if (!node.isDragging()) return;
			}
			node._setDragPosition(evt, elem);
			nodesToFireEvents.push(node);
		});
		nodesToFireEvents.forEach((node) => {
			node.fire("dragmove", {
				type: "dragmove",
				target: node,
				evt
			}, true);
		});
	},
	_endDragBefore(evt) {
		const drawNodes = [];
		DD._dragElements.forEach((elem) => {
			const { node } = elem;
			const stage = node.getStage();
			if (evt) stage.setPointersPositions(evt);
			if (!stage._changedPointerPositions.find((pos) => pos.id === elem.pointerId)) return;
			if (elem.dragStatus === "dragging" || elem.dragStatus === "stopped") {
				DD.justDragged = true;
				Konva$2._mouseListenClick = false;
				Konva$2._touchListenClick = false;
				Konva$2._pointerListenClick = false;
				elem.dragStatus = "stopped";
			}
			const drawNode = elem.node.getLayer() || elem.node instanceof Konva$2["Stage"] && elem.node;
			if (drawNode && drawNodes.indexOf(drawNode) === -1) drawNodes.push(drawNode);
		});
		drawNodes.forEach((drawNode) => {
			drawNode.draw();
		});
	},
	_endDragAfter(evt) {
		DD._dragElements.forEach((elem, key) => {
			if (elem.dragStatus === "stopped") elem.node.fire("dragend", {
				type: "dragend",
				target: elem.node,
				evt
			}, true);
			if (elem.dragStatus !== "dragging") DD._dragElements.delete(key);
		});
	}
};
if (Konva$2.isBrowser) {
	window.addEventListener("mouseup", DD._endDragBefore, true);
	window.addEventListener("touchend", DD._endDragBefore, true);
	window.addEventListener("touchcancel", DD._endDragBefore, true);
	window.addEventListener("mousemove", DD._drag);
	window.addEventListener("touchmove", DD._drag);
	window.addEventListener("mouseup", DD._endDragAfter, false);
	window.addEventListener("touchend", DD._endDragAfter, false);
	window.addEventListener("touchcancel", DD._endDragAfter, false);
}
function _formatValue(val) {
	if (Util._isString(val)) return "\"" + val + "\"";
	if (Object.prototype.toString.call(val) === "[object Number]") return val;
	if (Util._isBoolean(val)) return val;
	return Object.prototype.toString.call(val);
}
function RGBComponent(val) {
	if (val > 255) return 255;
	else if (val < 0) return 0;
	return Math.round(val);
}
function getNumberValidator() {
	if (Konva$2.isUnminified) return function(val, attr) {
		if (!Util._isNumber(val)) Util.warn(_formatValue(val) + " is a not valid value for \"" + attr + "\" attribute. The value should be a number.");
		return val;
	};
}
function getNumberOrArrayOfNumbersValidator(noOfElements) {
	if (Konva$2.isUnminified) return function(val, attr) {
		let isNumber = Util._isNumber(val);
		let isValidArray = Util._isArray(val) && val.length == noOfElements;
		if (!isNumber && !isValidArray) Util.warn(_formatValue(val) + " is a not valid value for \"" + attr + "\" attribute. The value should be a number or Array<number>(" + noOfElements + ")");
		return val;
	};
}
function getNumberOrAutoValidator() {
	if (Konva$2.isUnminified) return function(val, attr) {
		if (!(Util._isNumber(val) || val === "auto")) Util.warn(_formatValue(val) + " is a not valid value for \"" + attr + "\" attribute. The value should be a number or \"auto\".");
		return val;
	};
}
function getStringValidator() {
	if (Konva$2.isUnminified) return function(val, attr) {
		if (!Util._isString(val)) Util.warn(_formatValue(val) + " is a not valid value for \"" + attr + "\" attribute. The value should be a string.");
		return val;
	};
}
function getStringOrGradientValidator() {
	if (Konva$2.isUnminified) return function(val, attr) {
		const isString = Util._isString(val);
		const isGradient = Object.prototype.toString.call(val) === "[object CanvasGradient]" || val && val["addColorStop"];
		if (!(isString || isGradient)) Util.warn(_formatValue(val) + " is a not valid value for \"" + attr + "\" attribute. The value should be a string or a native gradient.");
		return val;
	};
}
function getNumberArrayValidator() {
	if (Konva$2.isUnminified) return function(val, attr) {
		const TypedArray = Int8Array ? Object.getPrototypeOf(Int8Array) : null;
		if (TypedArray && val instanceof TypedArray) return val;
		if (!Util._isArray(val)) Util.warn(_formatValue(val) + " is a not valid value for \"" + attr + "\" attribute. The value should be a array of numbers.");
		else val.forEach(function(item) {
			if (!Util._isNumber(item)) Util.warn("\"" + attr + "\" attribute has non numeric element " + item + ". Make sure that all elements are numbers.");
		});
		return val;
	};
}
function getBooleanValidator() {
	if (Konva$2.isUnminified) return function(val, attr) {
		if (!(val === true || val === false)) Util.warn(_formatValue(val) + " is a not valid value for \"" + attr + "\" attribute. The value should be a boolean.");
		return val;
	};
}
function getComponentValidator(components) {
	if (Konva$2.isUnminified) return function(val, attr) {
		if (val === void 0 || val === null) return val;
		if (!Util.isObject(val)) Util.warn(_formatValue(val) + " is a not valid value for \"" + attr + "\" attribute. The value should be an object with properties " + components);
		return val;
	};
}
var GET = "get";
var SET$1 = "set";
const Factory = {
	addGetterSetter(constructor, attr, def, validator, after) {
		Factory.addGetter(constructor, attr, def);
		Factory.addSetter(constructor, attr, validator, after);
		Factory.addOverloadedGetterSetter(constructor, attr);
	},
	addGetter(constructor, attr, def) {
		const method = GET + Util._capitalize(attr);
		constructor.prototype[method] = constructor.prototype[method] || function() {
			const val = this.attrs[attr];
			return val === void 0 ? def : val;
		};
	},
	addSetter(constructor, attr, validator, after) {
		const method = SET$1 + Util._capitalize(attr);
		if (!constructor.prototype[method]) Factory.overWriteSetter(constructor, attr, validator, after);
	},
	overWriteSetter(constructor, attr, validator, after) {
		const method = SET$1 + Util._capitalize(attr);
		constructor.prototype[method] = function(val) {
			if (validator && val !== void 0 && val !== null) val = validator.call(this, val, attr);
			this._setAttr(attr, val);
			if (after) after.call(this);
			return this;
		};
	},
	addComponentsGetterSetter(constructor, attr, components, validator, after) {
		const len = components.length, capitalize = Util._capitalize, getter = GET + capitalize(attr), setter = SET$1 + capitalize(attr);
		constructor.prototype[getter] = function() {
			const ret = {};
			for (let n = 0; n < len; n++) {
				const component = components[n];
				ret[component] = this.getAttr(attr + capitalize(component));
			}
			return ret;
		};
		const basicValidator = getComponentValidator(components);
		constructor.prototype[setter] = function(val) {
			const oldVal = this.attrs[attr];
			if (validator) val = validator.call(this, val, attr);
			if (basicValidator) basicValidator.call(this, val, attr);
			for (const key in val) {
				if (!val.hasOwnProperty(key)) continue;
				this._setAttr(attr + capitalize(key), val[key]);
			}
			if (!val) components.forEach((component) => {
				this._setAttr(attr + capitalize(component), void 0);
			});
			this._fireChangeEvent(attr, oldVal, val);
			if (after) after.call(this);
			return this;
		};
		Factory.addOverloadedGetterSetter(constructor, attr);
	},
	addOverloadedGetterSetter(constructor, attr) {
		const capitalizedAttr = Util._capitalize(attr), setter = SET$1 + capitalizedAttr, getter = GET + capitalizedAttr;
		constructor.prototype[attr] = function() {
			if (arguments.length) {
				this[setter](arguments[0]);
				return this;
			}
			return this[getter]();
		};
	},
	addDeprecatedGetterSetter(constructor, attr, def, validator) {
		Util.error("Adding deprecated " + attr);
		const method = GET + Util._capitalize(attr);
		const message = attr + " property is deprecated and will be removed soon. Look at Konva change log for more information.";
		constructor.prototype[method] = function() {
			Util.error(message);
			const val = this.attrs[attr];
			return val === void 0 ? def : val;
		};
		Factory.addSetter(constructor, attr, validator, function() {
			Util.error(message);
		});
		Factory.addOverloadedGetterSetter(constructor, attr);
	},
	backCompat(constructor, methods) {
		Util.each(methods, function(oldMethodName, newMethodName) {
			const method = constructor.prototype[newMethodName];
			const oldGetter = GET + Util._capitalize(oldMethodName);
			const oldSetter = SET$1 + Util._capitalize(oldMethodName);
			function deprecated() {
				method.apply(this, arguments);
				Util.error("\"" + oldMethodName + "\" method is deprecated and will be removed soon. Use \"\"" + newMethodName + "\" instead.");
			}
			constructor.prototype[oldMethodName] = deprecated;
			constructor.prototype[oldGetter] = deprecated;
			constructor.prototype[oldSetter] = deprecated;
		});
	},
	afterSetFilter() {
		this._filterUpToDate = false;
	}
};
function parseCSSFilters(cssFilter) {
	const filterRegex = /(\w+)\(([^)]+)\)/g;
	let match;
	while ((match = filterRegex.exec(cssFilter)) !== null) {
		const [, filterName, filterValue] = match;
		switch (filterName) {
			case "blur": {
				const blurRadius = parseFloat(filterValue.replace("px", ""));
				return function(imageData) {
					this.blurRadius(blurRadius * .5);
					const KonvaFilters = Konva$2.Filters;
					if (KonvaFilters && KonvaFilters.Blur) KonvaFilters.Blur.call(this, imageData);
				};
			}
			case "brightness": {
				const brightness = filterValue.includes("%") ? parseFloat(filterValue) / 100 : parseFloat(filterValue);
				return function(imageData) {
					this.brightness(brightness);
					const KonvaFilters = Konva$2.Filters;
					if (KonvaFilters && KonvaFilters.Brightness) KonvaFilters.Brightness.call(this, imageData);
				};
			}
			case "contrast": {
				const contrast = parseFloat(filterValue);
				return function(imageData) {
					const konvaContrast = 100 * (Math.sqrt(contrast) - 1);
					this.contrast(konvaContrast);
					const KonvaFilters = Konva$2.Filters;
					if (KonvaFilters && KonvaFilters.Contrast) KonvaFilters.Contrast.call(this, imageData);
				};
			}
			case "grayscale": return function(imageData) {
				const KonvaFilters = Konva$2.Filters;
				if (KonvaFilters && KonvaFilters.Grayscale) KonvaFilters.Grayscale.call(this, imageData);
			};
			case "sepia": return function(imageData) {
				const KonvaFilters = Konva$2.Filters;
				if (KonvaFilters && KonvaFilters.Sepia) KonvaFilters.Sepia.call(this, imageData);
			};
			case "invert": return function(imageData) {
				const KonvaFilters = Konva$2.Filters;
				if (KonvaFilters && KonvaFilters.Invert) KonvaFilters.Invert.call(this, imageData);
			};
			default:
				Util.warn(`CSS filter "${filterName}" is not supported in fallback mode. Consider using function filters for better compatibility.`);
				break;
		}
	}
	return () => {};
}
var ABSOLUTE_OPACITY = "absoluteOpacity", ALL_LISTENERS = "allEventListeners", ABSOLUTE_TRANSFORM = "absoluteTransform", ABSOLUTE_SCALE = "absoluteScale", CANVAS = "canvas", CHANGE = "Change", CHILDREN = "children", KONVA = "konva", LISTENING = "listening", MOUSEENTER$1 = "mouseenter", MOUSELEAVE$1 = "mouseleave", POINTERENTER$1 = "pointerenter", POINTERLEAVE$1 = "pointerleave", TOUCHENTER = "touchenter", TOUCHLEAVE = "touchleave", SET = "set", SHAPE = "Shape", SPACE$1 = " ", STAGE$1 = "stage", TRANSFORM = "transform", UPPER_STAGE = "Stage", VISIBLE = "visible", TRANSFORM_CHANGE_STR$1 = [
	"xChange.konva",
	"yChange.konva",
	"scaleXChange.konva",
	"scaleYChange.konva",
	"skewXChange.konva",
	"skewYChange.konva",
	"rotationChange.konva",
	"offsetXChange.konva",
	"offsetYChange.konva",
	"transformsEnabledChange.konva"
].join(SPACE$1);
var idCounter$1 = 1;
var Node = class Node {
	constructor(config) {
		this._id = idCounter$1++;
		this.eventListeners = {};
		this.attrs = {};
		this.index = 0;
		this._allEventListeners = null;
		this.parent = null;
		this._cache = /* @__PURE__ */ new Map();
		this._attachedDepsListeners = /* @__PURE__ */ new Map();
		this._lastPos = null;
		this._batchingTransformChange = false;
		this._needClearTransformCache = false;
		this._filterUpToDate = false;
		this._isUnderCache = false;
		this._dragEventId = null;
		this._shouldFireChangeEvents = false;
		this.setAttrs(config);
		this._shouldFireChangeEvents = true;
	}
	hasChildren() {
		return false;
	}
	_clearCache(attr) {
		if ((attr === TRANSFORM || attr === ABSOLUTE_TRANSFORM) && this._cache.get(attr)) this._cache.get(attr).dirty = true;
		else if (attr) this._cache.delete(attr);
		else this._cache.clear();
	}
	_getCache(attr, privateGetter) {
		let cache = this._cache.get(attr);
		if (cache === void 0 || (attr === TRANSFORM || attr === ABSOLUTE_TRANSFORM) && cache.dirty === true) {
			cache = privateGetter.call(this);
			this._cache.set(attr, cache);
		}
		return cache;
	}
	_calculate(name, deps, getter) {
		if (!this._attachedDepsListeners.get(name)) {
			const depsString = deps.map((dep) => dep + "Change.konva").join(SPACE$1);
			this.on(depsString, () => {
				this._clearCache(name);
			});
			this._attachedDepsListeners.set(name, true);
		}
		return this._getCache(name, getter);
	}
	_getCanvasCache() {
		return this._cache.get(CANVAS);
	}
	_clearSelfAndDescendantCache(attr) {
		this._clearCache(attr);
		if (attr === ABSOLUTE_TRANSFORM) this.fire("absoluteTransformChange");
	}
	clearCache() {
		if (this._cache.has(CANVAS)) {
			const { scene, filter, hit } = this._cache.get(CANVAS);
			Util.releaseCanvas(scene._canvas, filter._canvas, hit._canvas);
			this._cache.delete(CANVAS);
		}
		this._clearSelfAndDescendantCache();
		this._requestDraw();
		return this;
	}
	cache(config) {
		const conf = config || {};
		let rect = {};
		if (conf.x === void 0 || conf.y === void 0 || conf.width === void 0 || conf.height === void 0) rect = this.getClientRect({
			skipTransform: true,
			relativeTo: this.getParent() || void 0
		});
		let width = Math.ceil(conf.width || rect.width), height = Math.ceil(conf.height || rect.height), pixelRatio = conf.pixelRatio, x = conf.x === void 0 ? Math.floor(rect.x) : conf.x, y = conf.y === void 0 ? Math.floor(rect.y) : conf.y, offset = conf.offset || 0, drawBorder = conf.drawBorder || false, hitCanvasPixelRatio = conf.hitCanvasPixelRatio || 1;
		if (!width || !height) {
			Util.error("Can not cache the node. Width or height of the node equals 0. Caching is skipped.");
			return;
		}
		const extraPaddingX = Math.abs(Math.round(rect.x) - x) > .5 ? 1 : 0;
		const extraPaddingY = Math.abs(Math.round(rect.y) - y) > .5 ? 1 : 0;
		width += offset * 2 + extraPaddingX;
		height += offset * 2 + extraPaddingY;
		x -= offset;
		y -= offset;
		const cachedSceneCanvas = new SceneCanvas({
			pixelRatio,
			width,
			height
		}), cachedFilterCanvas = new SceneCanvas({
			pixelRatio,
			width: 0,
			height: 0,
			willReadFrequently: true
		}), cachedHitCanvas = new HitCanvas({
			pixelRatio: hitCanvasPixelRatio,
			width,
			height
		}), sceneContext = cachedSceneCanvas.getContext(), hitContext = cachedHitCanvas.getContext();
		const bufferCanvas = new SceneCanvas({
			width: cachedSceneCanvas.width / cachedSceneCanvas.pixelRatio + Math.abs(x),
			height: cachedSceneCanvas.height / cachedSceneCanvas.pixelRatio + Math.abs(y),
			pixelRatio: cachedSceneCanvas.pixelRatio
		}), bufferContext = bufferCanvas.getContext();
		cachedHitCanvas.isCache = true;
		cachedSceneCanvas.isCache = true;
		this._cache.delete(CANVAS);
		this._filterUpToDate = false;
		if (conf.imageSmoothingEnabled === false) {
			cachedSceneCanvas.getContext()._context.imageSmoothingEnabled = false;
			cachedFilterCanvas.getContext()._context.imageSmoothingEnabled = false;
		}
		sceneContext.save();
		hitContext.save();
		bufferContext.save();
		sceneContext.translate(-x, -y);
		hitContext.translate(-x, -y);
		bufferContext.translate(-x, -y);
		bufferCanvas.x = x;
		bufferCanvas.y = y;
		this._isUnderCache = true;
		this._clearSelfAndDescendantCache(ABSOLUTE_OPACITY);
		this._clearSelfAndDescendantCache(ABSOLUTE_SCALE);
		this.drawScene(cachedSceneCanvas, this, bufferCanvas);
		this.drawHit(cachedHitCanvas, this);
		this._isUnderCache = false;
		sceneContext.restore();
		hitContext.restore();
		if (drawBorder) {
			sceneContext.save();
			sceneContext.beginPath();
			sceneContext.rect(0, 0, width, height);
			sceneContext.closePath();
			sceneContext.setAttr("strokeStyle", "red");
			sceneContext.setAttr("lineWidth", 5);
			sceneContext.stroke();
			sceneContext.restore();
		}
		Util.releaseCanvas(bufferCanvas._canvas);
		this._cache.set(CANVAS, {
			scene: cachedSceneCanvas,
			filter: cachedFilterCanvas,
			hit: cachedHitCanvas,
			x,
			y
		});
		this._requestDraw();
		return this;
	}
	isCached() {
		return this._cache.has(CANVAS);
	}
	getClientRect(config) {
		throw new Error("abstract \"getClientRect\" method call");
	}
	_transformedRect(rect, top) {
		const points = [
			{
				x: rect.x,
				y: rect.y
			},
			{
				x: rect.x + rect.width,
				y: rect.y
			},
			{
				x: rect.x + rect.width,
				y: rect.y + rect.height
			},
			{
				x: rect.x,
				y: rect.y + rect.height
			}
		];
		let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
		const trans = this.getAbsoluteTransform(top);
		points.forEach(function(point) {
			const transformed = trans.point(point);
			if (minX === void 0) {
				minX = maxX = transformed.x;
				minY = maxY = transformed.y;
			}
			minX = Math.min(minX, transformed.x);
			minY = Math.min(minY, transformed.y);
			maxX = Math.max(maxX, transformed.x);
			maxY = Math.max(maxY, transformed.y);
		});
		return {
			x: minX,
			y: minY,
			width: maxX - minX,
			height: maxY - minY
		};
	}
	_drawCachedSceneCanvas(context) {
		context.save();
		context._applyOpacity(this);
		context._applyGlobalCompositeOperation(this);
		const canvasCache = this._getCanvasCache();
		context.translate(canvasCache.x, canvasCache.y);
		const cacheCanvas = this._getCachedSceneCanvas();
		const ratio = cacheCanvas.pixelRatio;
		context.drawImage(cacheCanvas._canvas, 0, 0, cacheCanvas.width / ratio, cacheCanvas.height / ratio);
		context.restore();
	}
	_drawCachedHitCanvas(context) {
		const canvasCache = this._getCanvasCache(), hitCanvas = canvasCache.hit;
		context.save();
		context.translate(canvasCache.x, canvasCache.y);
		context.drawImage(hitCanvas._canvas, 0, 0, hitCanvas.width / hitCanvas.pixelRatio, hitCanvas.height / hitCanvas.pixelRatio);
		context.restore();
	}
	_getCachedSceneCanvas() {
		let filters = this.filters(), cachedCanvas = this._getCanvasCache(), sceneCanvas = cachedCanvas.scene, filterCanvas = cachedCanvas.filter, filterContext = filterCanvas.getContext(), len, imageData, n, filter;
		if (!filters || filters.length === 0) return sceneCanvas;
		if (this._filterUpToDate) return filterCanvas;
		let useNativeOnly = true;
		for (let i = 0; i < filters.length; i++) {
			if (typeof filters[i] === "string" && !isCSSFiltersSupported()) {}
			if (typeof filters[i] !== "string" || !isCSSFiltersSupported()) {
				useNativeOnly = false;
				break;
			}
		}
		const ratio = sceneCanvas.pixelRatio;
		filterCanvas.setSize(sceneCanvas.width / sceneCanvas.pixelRatio, sceneCanvas.height / sceneCanvas.pixelRatio);
		if (useNativeOnly) {
			const finalFilter = filters.join(" ");
			filterContext.save();
			filterContext.setAttr("filter", finalFilter);
			filterContext.drawImage(sceneCanvas._canvas, 0, 0, sceneCanvas.getWidth() / ratio, sceneCanvas.getHeight() / ratio);
			filterContext.restore();
			this._filterUpToDate = true;
			return filterCanvas;
		}
		try {
			len = filters.length;
			filterContext.clear();
			filterContext.drawImage(sceneCanvas._canvas, 0, 0, sceneCanvas.getWidth() / ratio, sceneCanvas.getHeight() / ratio);
			imageData = filterContext.getImageData(0, 0, filterCanvas.getWidth(), filterCanvas.getHeight());
			for (n = 0; n < len; n++) {
				filter = filters[n];
				if (typeof filter === "string") filter = parseCSSFilters(filter);
				filter.call(this, imageData);
				filterContext.putImageData(imageData, 0, 0);
			}
		} catch (e) {
			Util.error("Unable to apply filter. " + e.message + " This post my help you https://konvajs.org/docs/posts/Tainted_Canvas.html.");
		}
		this._filterUpToDate = true;
		return filterCanvas;
	}
	on(evtStr, handler) {
		if (this._cache) this._cache.delete(ALL_LISTENERS);
		if (arguments.length === 3) return this._delegate.apply(this, arguments);
		const events = evtStr.split(SPACE$1);
		for (let n = 0; n < events.length; n++) {
			const parts = events[n].split(".");
			const baseEvent = parts[0];
			const name = parts[1] || "";
			if (!this.eventListeners[baseEvent]) this.eventListeners[baseEvent] = [];
			this.eventListeners[baseEvent].push({
				name,
				handler
			});
		}
		return this;
	}
	off(evtStr, callback) {
		let events = (evtStr || "").split(SPACE$1), len = events.length, n, t, event, parts, baseEvent, name;
		this._cache && this._cache.delete(ALL_LISTENERS);
		if (!evtStr) for (t in this.eventListeners) this._off(t);
		for (n = 0; n < len; n++) {
			event = events[n];
			parts = event.split(".");
			baseEvent = parts[0];
			name = parts[1];
			if (baseEvent) {
				if (this.eventListeners[baseEvent]) this._off(baseEvent, name, callback);
			} else for (t in this.eventListeners) this._off(t, name, callback);
		}
		return this;
	}
	dispatchEvent(evt) {
		const e = {
			target: this,
			type: evt.type,
			evt
		};
		this.fire(evt.type, e);
		return this;
	}
	addEventListener(type, handler) {
		this.on(type, function(evt) {
			handler.call(this, evt.evt);
		});
		return this;
	}
	removeEventListener(type) {
		this.off(type);
		return this;
	}
	_delegate(event, selector, handler) {
		const stopNode = this;
		this.on(event, function(evt) {
			const targets = evt.target.findAncestors(selector, true, stopNode);
			for (let i = 0; i < targets.length; i++) {
				evt = Util.cloneObject(evt);
				evt.currentTarget = targets[i];
				handler.call(targets[i], evt);
			}
		});
	}
	remove() {
		if (this.isDragging()) this.stopDrag();
		DD._dragElements.delete(this._id);
		this._remove();
		return this;
	}
	_clearCaches() {
		this._clearSelfAndDescendantCache(ABSOLUTE_TRANSFORM);
		this._clearSelfAndDescendantCache(ABSOLUTE_OPACITY);
		this._clearSelfAndDescendantCache(ABSOLUTE_SCALE);
		this._clearSelfAndDescendantCache(STAGE$1);
		this._clearSelfAndDescendantCache(VISIBLE);
		this._clearSelfAndDescendantCache(LISTENING);
	}
	_remove() {
		this._clearCaches();
		const parent = this.getParent();
		if (parent && parent.children) {
			parent.children.splice(this.index, 1);
			parent._setChildrenIndices();
			this.parent = null;
		}
	}
	destroy() {
		this.remove();
		this.clearCache();
		return this;
	}
	getAttr(attr) {
		const method = "get" + Util._capitalize(attr);
		if (Util._isFunction(this[method])) return this[method]();
		return this.attrs[attr];
	}
	getAncestors() {
		let parent = this.getParent(), ancestors = [];
		while (parent) {
			ancestors.push(parent);
			parent = parent.getParent();
		}
		return ancestors;
	}
	getAttrs() {
		return this.attrs || {};
	}
	setAttrs(config) {
		this._batchTransformChanges(() => {
			let key, method;
			if (!config) return this;
			for (key in config) {
				if (key === CHILDREN) continue;
				method = SET + Util._capitalize(key);
				if (Util._isFunction(this[method])) this[method](config[key]);
				else this._setAttr(key, config[key]);
			}
		});
		return this;
	}
	isListening() {
		return this._getCache(LISTENING, this._isListening);
	}
	_isListening(relativeTo) {
		if (!this.listening()) return false;
		const parent = this.getParent();
		if (parent && parent !== relativeTo && this !== relativeTo) return parent._isListening(relativeTo);
		else return true;
	}
	isVisible() {
		return this._getCache(VISIBLE, this._isVisible);
	}
	_isVisible(relativeTo) {
		if (!this.visible()) return false;
		const parent = this.getParent();
		if (parent && parent !== relativeTo && this !== relativeTo) return parent._isVisible(relativeTo);
		else return true;
	}
	shouldDrawHit(top, skipDragCheck = false) {
		if (top) return this._isVisible(top) && this._isListening(top);
		const layer = this.getLayer();
		let layerUnderDrag = false;
		DD._dragElements.forEach((elem) => {
			if (elem.dragStatus !== "dragging") return;
			else if (elem.node.nodeType === "Stage") layerUnderDrag = true;
			else if (elem.node.getLayer() === layer) layerUnderDrag = true;
		});
		const dragSkip = !skipDragCheck && !Konva$2.hitOnDragEnabled && (layerUnderDrag || Konva$2.isTransforming());
		return this.isListening() && this.isVisible() && !dragSkip;
	}
	show() {
		this.visible(true);
		return this;
	}
	hide() {
		this.visible(false);
		return this;
	}
	getZIndex() {
		return this.index || 0;
	}
	getAbsoluteZIndex() {
		let depth = this.getDepth(), that = this, index = 0, nodes, len, n, child;
		function addChildren(children) {
			nodes = [];
			len = children.length;
			for (n = 0; n < len; n++) {
				child = children[n];
				index++;
				if (child.nodeType !== SHAPE) nodes = nodes.concat(child.getChildren().slice());
				if (child._id === that._id) n = len;
			}
			if (nodes.length > 0 && nodes[0].getDepth() <= depth) addChildren(nodes);
		}
		const stage = this.getStage();
		if (that.nodeType !== UPPER_STAGE && stage) addChildren(stage.getChildren());
		return index;
	}
	getDepth() {
		let depth = 0, parent = this.parent;
		while (parent) {
			depth++;
			parent = parent.parent;
		}
		return depth;
	}
	_batchTransformChanges(func) {
		this._batchingTransformChange = true;
		func();
		this._batchingTransformChange = false;
		if (this._needClearTransformCache) {
			this._clearCache(TRANSFORM);
			this._clearSelfAndDescendantCache(ABSOLUTE_TRANSFORM);
		}
		this._needClearTransformCache = false;
	}
	setPosition(pos) {
		this._batchTransformChanges(() => {
			this.x(pos.x);
			this.y(pos.y);
		});
		return this;
	}
	getPosition() {
		return {
			x: this.x(),
			y: this.y()
		};
	}
	getRelativePointerPosition() {
		const stage = this.getStage();
		if (!stage) return null;
		const pos = stage.getPointerPosition();
		if (!pos) return null;
		const transform = this.getAbsoluteTransform().copy();
		transform.invert();
		return transform.point(pos);
	}
	getAbsolutePosition(top) {
		let haveCachedParent = false;
		let parent = this.parent;
		while (parent) {
			if (parent.isCached()) {
				haveCachedParent = true;
				break;
			}
			parent = parent.parent;
		}
		if (haveCachedParent && !top) top = true;
		const absoluteMatrix = this.getAbsoluteTransform(top).getMatrix(), absoluteTransform = new Transform(), offset = this.offset();
		absoluteTransform.m = absoluteMatrix.slice();
		absoluteTransform.translate(offset.x, offset.y);
		return absoluteTransform.getTranslation();
	}
	setAbsolutePosition(pos) {
		const { x, y, ...origTrans } = this._clearTransform();
		this.attrs.x = x;
		this.attrs.y = y;
		this._clearCache(TRANSFORM);
		const it = this._getAbsoluteTransform().copy();
		it.invert();
		it.translate(pos.x, pos.y);
		pos = {
			x: this.attrs.x + it.getTranslation().x,
			y: this.attrs.y + it.getTranslation().y
		};
		this._setTransform(origTrans);
		this.setPosition({
			x: pos.x,
			y: pos.y
		});
		this._clearCache(TRANSFORM);
		this._clearSelfAndDescendantCache(ABSOLUTE_TRANSFORM);
		return this;
	}
	_setTransform(trans) {
		let key;
		for (key in trans) this.attrs[key] = trans[key];
	}
	_clearTransform() {
		const trans = {
			x: this.x(),
			y: this.y(),
			rotation: this.rotation(),
			scaleX: this.scaleX(),
			scaleY: this.scaleY(),
			offsetX: this.offsetX(),
			offsetY: this.offsetY(),
			skewX: this.skewX(),
			skewY: this.skewY()
		};
		this.attrs.x = 0;
		this.attrs.y = 0;
		this.attrs.rotation = 0;
		this.attrs.scaleX = 1;
		this.attrs.scaleY = 1;
		this.attrs.offsetX = 0;
		this.attrs.offsetY = 0;
		this.attrs.skewX = 0;
		this.attrs.skewY = 0;
		return trans;
	}
	move(change) {
		let changeX = change.x, changeY = change.y, x = this.x(), y = this.y();
		if (changeX !== void 0) x += changeX;
		if (changeY !== void 0) y += changeY;
		this.setPosition({
			x,
			y
		});
		return this;
	}
	_eachAncestorReverse(func, top) {
		let family = [], parent = this.getParent(), len, n;
		if (top && top._id === this._id) return;
		family.unshift(this);
		while (parent && (!top || parent._id !== top._id)) {
			family.unshift(parent);
			parent = parent.parent;
		}
		len = family.length;
		for (n = 0; n < len; n++) func(family[n]);
	}
	rotate(theta) {
		this.rotation(this.rotation() + theta);
		return this;
	}
	moveToTop() {
		if (!this.parent) {
			Util.warn("Node has no parent. moveToTop function is ignored.");
			return false;
		}
		const index = this.index;
		if (index < this.parent.getChildren().length - 1) {
			this.parent.children.splice(index, 1);
			this.parent.children.push(this);
			this.parent._setChildrenIndices();
			return true;
		}
		return false;
	}
	moveUp() {
		if (!this.parent) {
			Util.warn("Node has no parent. moveUp function is ignored.");
			return false;
		}
		const index = this.index;
		if (index < this.parent.getChildren().length - 1) {
			this.parent.children.splice(index, 1);
			this.parent.children.splice(index + 1, 0, this);
			this.parent._setChildrenIndices();
			return true;
		}
		return false;
	}
	moveDown() {
		if (!this.parent) {
			Util.warn("Node has no parent. moveDown function is ignored.");
			return false;
		}
		const index = this.index;
		if (index > 0) {
			this.parent.children.splice(index, 1);
			this.parent.children.splice(index - 1, 0, this);
			this.parent._setChildrenIndices();
			return true;
		}
		return false;
	}
	moveToBottom() {
		if (!this.parent) {
			Util.warn("Node has no parent. moveToBottom function is ignored.");
			return false;
		}
		const index = this.index;
		if (index > 0) {
			this.parent.children.splice(index, 1);
			this.parent.children.unshift(this);
			this.parent._setChildrenIndices();
			return true;
		}
		return false;
	}
	setZIndex(zIndex) {
		if (!this.parent) {
			Util.warn("Node has no parent. zIndex parameter is ignored.");
			return this;
		}
		if (zIndex < 0 || zIndex >= this.parent.children.length) Util.warn("Unexpected value " + zIndex + " for zIndex property. zIndex is just index of a node in children of its parent. Expected value is from 0 to " + (this.parent.children.length - 1) + ".");
		const index = this.index;
		this.parent.children.splice(index, 1);
		this.parent.children.splice(zIndex, 0, this);
		this.parent._setChildrenIndices();
		return this;
	}
	getAbsoluteOpacity() {
		return this._getCache(ABSOLUTE_OPACITY, this._getAbsoluteOpacity);
	}
	_getAbsoluteOpacity() {
		let absOpacity = this.opacity();
		const parent = this.getParent();
		if (parent && !parent._isUnderCache) absOpacity *= parent.getAbsoluteOpacity();
		return absOpacity;
	}
	moveTo(newContainer) {
		if (this.getParent() !== newContainer) {
			this._remove();
			newContainer.add(this);
		}
		return this;
	}
	toObject() {
		let attrs = this.getAttrs(), key, val, getter, defaultValue, nonPlainObject;
		const obj = {
			attrs: {},
			className: this.getClassName()
		};
		for (key in attrs) {
			val = attrs[key];
			nonPlainObject = Util.isObject(val) && !Util._isPlainObject(val) && !Util._isArray(val);
			if (nonPlainObject) continue;
			getter = typeof this[key] === "function" && this[key];
			delete attrs[key];
			defaultValue = getter ? getter.call(this) : null;
			attrs[key] = val;
			if (defaultValue !== val) obj.attrs[key] = val;
		}
		return Util._prepareToStringify(obj);
	}
	toJSON() {
		return JSON.stringify(this.toObject());
	}
	getParent() {
		return this.parent;
	}
	findAncestors(selector, includeSelf, stopNode) {
		const res = [];
		if (includeSelf && this._isMatch(selector)) res.push(this);
		let ancestor = this.parent;
		while (ancestor) {
			if (ancestor === stopNode) return res;
			if (ancestor._isMatch(selector)) res.push(ancestor);
			ancestor = ancestor.parent;
		}
		return res;
	}
	isAncestorOf(node) {
		return false;
	}
	findAncestor(selector, includeSelf, stopNode) {
		return this.findAncestors(selector, includeSelf, stopNode)[0];
	}
	_isMatch(selector) {
		if (!selector) return false;
		if (typeof selector === "function") return selector(this);
		let selectorArr = selector.replace(/ /g, "").split(","), len = selectorArr.length, n, sel;
		for (n = 0; n < len; n++) {
			sel = selectorArr[n];
			if (!Util.isValidSelector(sel)) {
				Util.warn("Selector \"" + sel + "\" is invalid. Allowed selectors examples are \"#foo\", \".bar\" or \"Group\".");
				Util.warn("If you have a custom shape with such className, please change it to start with upper letter like \"Triangle\".");
				Util.warn("Konva is awesome, right?");
			}
			if (sel.charAt(0) === "#") {
				if (this.id() === sel.slice(1)) return true;
			} else if (sel.charAt(0) === ".") {
				if (this.hasName(sel.slice(1))) return true;
			} else if (this.className === sel || this.nodeType === sel) return true;
		}
		return false;
	}
	getLayer() {
		const parent = this.getParent();
		return parent ? parent.getLayer() : null;
	}
	getStage() {
		return this._getCache(STAGE$1, this._getStage);
	}
	_getStage() {
		const parent = this.getParent();
		if (parent) return parent.getStage();
		else return null;
	}
	fire(eventType, evt = {}, bubble) {
		evt.target = evt.target || this;
		if (bubble) this._fireAndBubble(eventType, evt);
		else this._fire(eventType, evt);
		return this;
	}
	getAbsoluteTransform(top) {
		if (top) return this._getAbsoluteTransform(top);
		else return this._getCache(ABSOLUTE_TRANSFORM, this._getAbsoluteTransform);
	}
	_getAbsoluteTransform(top) {
		let at;
		if (top) {
			at = new Transform();
			this._eachAncestorReverse(function(node) {
				const transformsEnabled = node.transformsEnabled();
				if (transformsEnabled === "all") at.multiply(node.getTransform());
				else if (transformsEnabled === "position") at.translate(node.x() - node.offsetX(), node.y() - node.offsetY());
			}, top);
			return at;
		} else {
			at = this._cache.get(ABSOLUTE_TRANSFORM) || new Transform();
			if (this.parent) this.parent.getAbsoluteTransform().copyInto(at);
			else at.reset();
			const transformsEnabled = this.transformsEnabled();
			if (transformsEnabled === "all") at.multiply(this.getTransform());
			else if (transformsEnabled === "position") {
				const x = this.attrs.x || 0;
				const y = this.attrs.y || 0;
				const offsetX = this.attrs.offsetX || 0;
				const offsetY = this.attrs.offsetY || 0;
				at.translate(x - offsetX, y - offsetY);
			}
			at.dirty = false;
			return at;
		}
	}
	getAbsoluteScale(top) {
		let parent = this;
		while (parent) {
			if (parent._isUnderCache) top = parent;
			parent = parent.getParent();
		}
		const attrs = this.getAbsoluteTransform(top).decompose();
		return {
			x: attrs.scaleX,
			y: attrs.scaleY
		};
	}
	getAbsoluteRotation() {
		return this.getAbsoluteTransform().decompose().rotation;
	}
	getTransform() {
		return this._getCache(TRANSFORM, this._getTransform);
	}
	_getTransform() {
		var _a, _b;
		const m = this._cache.get(TRANSFORM) || new Transform();
		m.reset();
		const x = this.x(), y = this.y(), rotation = Konva$2.getAngle(this.rotation()), scaleX = (_a = this.attrs.scaleX) !== null && _a !== void 0 ? _a : 1, scaleY = (_b = this.attrs.scaleY) !== null && _b !== void 0 ? _b : 1, skewX = this.attrs.skewX || 0, skewY = this.attrs.skewY || 0, offsetX = this.attrs.offsetX || 0, offsetY = this.attrs.offsetY || 0;
		if (x !== 0 || y !== 0) m.translate(x, y);
		if (rotation !== 0) m.rotate(rotation);
		if (skewX !== 0 || skewY !== 0) m.skew(skewX, skewY);
		if (scaleX !== 1 || scaleY !== 1) m.scale(scaleX, scaleY);
		if (offsetX !== 0 || offsetY !== 0) m.translate(-1 * offsetX, -1 * offsetY);
		m.dirty = false;
		return m;
	}
	clone(obj) {
		let attrs = Util.cloneObject(this.attrs), key, allListeners, len, n, listener;
		for (key in obj) attrs[key] = obj[key];
		const node = new this.constructor(attrs);
		for (key in this.eventListeners) {
			allListeners = this.eventListeners[key];
			len = allListeners.length;
			for (n = 0; n < len; n++) {
				listener = allListeners[n];
				if (listener.name.indexOf(KONVA) < 0) {
					if (!node.eventListeners[key]) node.eventListeners[key] = [];
					node.eventListeners[key].push(listener);
				}
			}
		}
		return node;
	}
	_toKonvaCanvas(config) {
		config = config || {};
		const box = this.getClientRect();
		const stage = this.getStage(), x = config.x !== void 0 ? config.x : Math.floor(box.x), y = config.y !== void 0 ? config.y : Math.floor(box.y), pixelRatio = config.pixelRatio || 1, canvas = new SceneCanvas({
			width: config.width || Math.ceil(box.width) || (stage ? stage.width() : 0),
			height: config.height || Math.ceil(box.height) || (stage ? stage.height() : 0),
			pixelRatio
		}), context = canvas.getContext();
		const bufferCanvas = new SceneCanvas({
			width: canvas.width / canvas.pixelRatio + Math.abs(x),
			height: canvas.height / canvas.pixelRatio + Math.abs(y),
			pixelRatio: canvas.pixelRatio
		});
		if (config.imageSmoothingEnabled === false) context._context.imageSmoothingEnabled = false;
		context.save();
		if (x || y) context.translate(-1 * x, -1 * y);
		this.drawScene(canvas, void 0, bufferCanvas);
		context.restore();
		return canvas;
	}
	toCanvas(config) {
		return this._toKonvaCanvas(config)._canvas;
	}
	toDataURL(config) {
		config = config || {};
		const mimeType = config.mimeType || null, quality = config.quality || null;
		const url = this._toKonvaCanvas(config).toDataURL(mimeType, quality);
		if (config.callback) config.callback(url);
		return url;
	}
	toImage(config) {
		return new Promise((resolve, reject) => {
			try {
				const callback = config === null || config === void 0 ? void 0 : config.callback;
				if (callback) delete config.callback;
				Util._urlToImage(this.toDataURL(config), function(img) {
					resolve(img);
					callback === null || callback === void 0 || callback(img);
				});
			} catch (err) {
				reject(err);
			}
		});
	}
	toBlob(config) {
		return new Promise((resolve, reject) => {
			try {
				const callback = config === null || config === void 0 ? void 0 : config.callback;
				if (callback) delete config.callback;
				this.toCanvas(config).toBlob((blob) => {
					resolve(blob);
					callback === null || callback === void 0 || callback(blob);
				}, config === null || config === void 0 ? void 0 : config.mimeType, config === null || config === void 0 ? void 0 : config.quality);
			} catch (err) {
				reject(err);
			}
		});
	}
	setSize(size) {
		this.width(size.width);
		this.height(size.height);
		return this;
	}
	getSize() {
		return {
			width: this.width(),
			height: this.height()
		};
	}
	getClassName() {
		return this.className || this.nodeType;
	}
	getType() {
		return this.nodeType;
	}
	getDragDistance() {
		if (this.attrs.dragDistance !== void 0) return this.attrs.dragDistance;
		else if (this.parent) return this.parent.getDragDistance();
		else return Konva$2.dragDistance;
	}
	_off(type, name, callback) {
		let evtListeners = this.eventListeners[type], i, evtName, handler;
		for (i = 0; i < evtListeners.length; i++) {
			evtName = evtListeners[i].name;
			handler = evtListeners[i].handler;
			if ((evtName !== "konva" || name === "konva") && (!name || evtName === name) && (!callback || callback === handler)) {
				evtListeners.splice(i, 1);
				if (evtListeners.length === 0) {
					delete this.eventListeners[type];
					break;
				}
				i--;
			}
		}
	}
	_fireChangeEvent(attr, oldVal, newVal) {
		this._fire(attr + CHANGE, {
			oldVal,
			newVal
		});
	}
	addName(name) {
		if (!this.hasName(name)) {
			const oldName = this.name();
			const newName = oldName ? oldName + " " + name : name;
			this.name(newName);
		}
		return this;
	}
	hasName(name) {
		if (!name) return false;
		const fullName = this.name();
		if (!fullName) return false;
		return (fullName || "").split(/\s/g).indexOf(name) !== -1;
	}
	removeName(name) {
		const names = (this.name() || "").split(/\s/g);
		const index = names.indexOf(name);
		if (index !== -1) {
			names.splice(index, 1);
			this.name(names.join(" "));
		}
		return this;
	}
	setAttr(attr, val) {
		const func = this[SET + Util._capitalize(attr)];
		if (Util._isFunction(func)) func.call(this, val);
		else this._setAttr(attr, val);
		return this;
	}
	_requestDraw() {
		if (Konva$2.autoDrawEnabled) {
			const drawNode = this.getLayer() || this.getStage();
			drawNode === null || drawNode === void 0 || drawNode.batchDraw();
		}
	}
	_setAttr(key, val) {
		const oldVal = this.attrs[key];
		if (oldVal === val && !Util.isObject(val)) return;
		if (val === void 0 || val === null) delete this.attrs[key];
		else this.attrs[key] = val;
		if (this._shouldFireChangeEvents) this._fireChangeEvent(key, oldVal, val);
		this._requestDraw();
	}
	_setComponentAttr(key, component, val) {
		let oldVal;
		if (val !== void 0) {
			oldVal = this.attrs[key];
			if (!oldVal) this.attrs[key] = this.getAttr(key);
			this.attrs[key][component] = val;
			this._fireChangeEvent(key, oldVal, val);
		}
	}
	_fireAndBubble(eventType, evt, compareShape) {
		if (evt && this.nodeType === SHAPE) evt.target = this;
		const nonBubbling = [
			MOUSEENTER$1,
			MOUSELEAVE$1,
			POINTERENTER$1,
			POINTERLEAVE$1,
			TOUCHENTER,
			TOUCHLEAVE
		];
		if (!(nonBubbling.indexOf(eventType) !== -1 && (compareShape && (this === compareShape || this.isAncestorOf && this.isAncestorOf(compareShape)) || this.nodeType === "Stage" && !compareShape))) {
			this._fire(eventType, evt);
			const stopBubble = nonBubbling.indexOf(eventType) !== -1 && compareShape && compareShape.isAncestorOf && compareShape.isAncestorOf(this) && !compareShape.isAncestorOf(this.parent);
			if ((evt && !evt.cancelBubble || !evt) && this.parent && this.parent.isListening() && !stopBubble) if (compareShape && compareShape.parent) this._fireAndBubble.call(this.parent, eventType, evt, compareShape);
			else this._fireAndBubble.call(this.parent, eventType, evt);
		}
	}
	_getProtoListeners(eventType) {
		var _a, _b;
		const { nodeType } = this;
		const allListeners = Node.protoListenerMap.get(nodeType) || {};
		let events = allListeners === null || allListeners === void 0 ? void 0 : allListeners[eventType];
		if (events === void 0) {
			events = [];
			let obj = Object.getPrototypeOf(this);
			while (obj) {
				const hierarchyEvents = (_b = (_a = obj.eventListeners) === null || _a === void 0 ? void 0 : _a[eventType]) !== null && _b !== void 0 ? _b : [];
				events.push(...hierarchyEvents);
				obj = Object.getPrototypeOf(obj);
			}
			allListeners[eventType] = events;
			Node.protoListenerMap.set(nodeType, allListeners);
		}
		return events;
	}
	_fire(eventType, evt) {
		evt = evt || {};
		evt.currentTarget = this;
		evt.type = eventType;
		const topListeners = this._getProtoListeners(eventType);
		if (topListeners) for (let i = 0; i < topListeners.length; i++) topListeners[i].handler.call(this, evt);
		const selfListeners = this.eventListeners[eventType];
		if (selfListeners) for (let i = 0; i < selfListeners.length; i++) selfListeners[i].handler.call(this, evt);
	}
	draw() {
		this.drawScene();
		this.drawHit();
		return this;
	}
	_createDragElement(evt) {
		const pointerId = evt ? evt.pointerId : void 0;
		const stage = this.getStage();
		const ap = this.getAbsolutePosition();
		if (!stage) return;
		const pos = stage._getPointerById(pointerId) || stage._changedPointerPositions[0] || ap;
		DD._dragElements.set(this._id, {
			node: this,
			startPointerPos: pos,
			offset: {
				x: pos.x - ap.x,
				y: pos.y - ap.y
			},
			dragStatus: "ready",
			pointerId
		});
	}
	startDrag(evt, bubbleEvent = true) {
		if (!DD._dragElements.has(this._id)) this._createDragElement(evt);
		const elem = DD._dragElements.get(this._id);
		elem.dragStatus = "dragging";
		this.fire("dragstart", {
			type: "dragstart",
			target: this,
			evt: evt && evt.evt
		}, bubbleEvent);
	}
	_setDragPosition(evt, elem) {
		const pos = this.getStage()._getPointerById(elem.pointerId);
		if (!pos) return;
		let newNodePos = {
			x: pos.x - elem.offset.x,
			y: pos.y - elem.offset.y
		};
		const dbf = this.dragBoundFunc();
		if (dbf !== void 0) {
			const bounded = dbf.call(this, newNodePos, evt);
			if (!bounded) Util.warn("dragBoundFunc did not return any value. That is unexpected behavior. You must return new absolute position from dragBoundFunc.");
			else newNodePos = bounded;
		}
		if (!this._lastPos || this._lastPos.x !== newNodePos.x || this._lastPos.y !== newNodePos.y) {
			this.setAbsolutePosition(newNodePos);
			this._requestDraw();
		}
		this._lastPos = newNodePos;
	}
	stopDrag(evt) {
		const elem = DD._dragElements.get(this._id);
		if (elem) elem.dragStatus = "stopped";
		DD._endDragBefore(evt);
		DD._endDragAfter(evt);
	}
	setDraggable(draggable) {
		this._setAttr("draggable", draggable);
		this._dragChange();
	}
	isDragging() {
		const elem = DD._dragElements.get(this._id);
		return elem ? elem.dragStatus === "dragging" : false;
	}
	_listenDrag() {
		this._dragCleanup();
		this.on("mousedown.konva touchstart.konva", function(evt) {
			if (!(!(evt.evt["button"] !== void 0) || Konva$2.dragButtons.indexOf(evt.evt["button"]) >= 0)) return;
			if (this.isDragging()) return;
			let hasDraggingChild = false;
			DD._dragElements.forEach((elem) => {
				if (this.isAncestorOf(elem.node)) hasDraggingChild = true;
			});
			if (!hasDraggingChild) this._createDragElement(evt);
		});
	}
	_dragChange() {
		if (this.attrs.draggable) this._listenDrag();
		else {
			this._dragCleanup();
			if (!this.getStage()) return;
			const dragElement = DD._dragElements.get(this._id);
			const isDragging = dragElement && dragElement.dragStatus === "dragging";
			const isReady = dragElement && dragElement.dragStatus === "ready";
			if (isDragging) this.stopDrag();
			else if (isReady) DD._dragElements.delete(this._id);
		}
	}
	_dragCleanup() {
		this.off("mousedown.konva");
		this.off("touchstart.konva");
	}
	isClientRectOnScreen(margin = {
		x: 0,
		y: 0
	}) {
		const stage = this.getStage();
		if (!stage) return false;
		const screenRect = {
			x: -margin.x,
			y: -margin.y,
			width: stage.width() + 2 * margin.x,
			height: stage.height() + 2 * margin.y
		};
		return Util.haveIntersection(screenRect, this.getClientRect());
	}
	static create(data, container) {
		if (Util._isString(data)) data = JSON.parse(data);
		return this._createNode(data, container);
	}
	static _createNode(obj, container) {
		let className = Node.prototype.getClassName.call(obj), children = obj.children, no, len, n;
		if (container) obj.attrs.container = container;
		if (!Konva$2[className]) {
			Util.warn("Can not find a node with class name \"" + className + "\". Fallback to \"Shape\".");
			className = "Shape";
		}
		const Class = Konva$2[className];
		no = new Class(obj.attrs);
		if (children) {
			len = children.length;
			for (n = 0; n < len; n++) no.add(Node._createNode(children[n]));
		}
		return no;
	}
};
Node.protoListenerMap = /* @__PURE__ */ new Map();
Node.prototype.nodeType = "Node";
Node.prototype._attrsAffectingSize = [];
Node.prototype.eventListeners = {};
Node.prototype.on.call(Node.prototype, TRANSFORM_CHANGE_STR$1, function() {
	if (this._batchingTransformChange) {
		this._needClearTransformCache = true;
		return;
	}
	this._clearCache(TRANSFORM);
	this._clearSelfAndDescendantCache(ABSOLUTE_TRANSFORM);
});
Node.prototype.on.call(Node.prototype, "visibleChange.konva", function() {
	this._clearSelfAndDescendantCache(VISIBLE);
});
Node.prototype.on.call(Node.prototype, "listeningChange.konva", function() {
	this._clearSelfAndDescendantCache(LISTENING);
});
Node.prototype.on.call(Node.prototype, "opacityChange.konva", function() {
	this._clearSelfAndDescendantCache(ABSOLUTE_OPACITY);
});
var addGetterSetter = Factory.addGetterSetter;
addGetterSetter(Node, "zIndex");
addGetterSetter(Node, "absolutePosition");
addGetterSetter(Node, "position");
addGetterSetter(Node, "x", 0, getNumberValidator());
addGetterSetter(Node, "y", 0, getNumberValidator());
addGetterSetter(Node, "globalCompositeOperation", "source-over", getStringValidator());
addGetterSetter(Node, "opacity", 1, getNumberValidator());
addGetterSetter(Node, "name", "", getStringValidator());
addGetterSetter(Node, "id", "", getStringValidator());
addGetterSetter(Node, "rotation", 0, getNumberValidator());
Factory.addComponentsGetterSetter(Node, "scale", ["x", "y"]);
addGetterSetter(Node, "scaleX", 1, getNumberValidator());
addGetterSetter(Node, "scaleY", 1, getNumberValidator());
Factory.addComponentsGetterSetter(Node, "skew", ["x", "y"]);
addGetterSetter(Node, "skewX", 0, getNumberValidator());
addGetterSetter(Node, "skewY", 0, getNumberValidator());
Factory.addComponentsGetterSetter(Node, "offset", ["x", "y"]);
addGetterSetter(Node, "offsetX", 0, getNumberValidator());
addGetterSetter(Node, "offsetY", 0, getNumberValidator());
addGetterSetter(Node, "dragDistance", void 0, getNumberValidator());
addGetterSetter(Node, "width", 0, getNumberValidator());
addGetterSetter(Node, "height", 0, getNumberValidator());
addGetterSetter(Node, "listening", true, getBooleanValidator());
addGetterSetter(Node, "preventDefault", true, getBooleanValidator());
addGetterSetter(Node, "filters", void 0, function(val) {
	this._filterUpToDate = false;
	return val;
});
addGetterSetter(Node, "visible", true, getBooleanValidator());
addGetterSetter(Node, "transformsEnabled", "all", getStringValidator());
addGetterSetter(Node, "size");
addGetterSetter(Node, "dragBoundFunc");
addGetterSetter(Node, "draggable", false, getBooleanValidator());
Factory.backCompat(Node, {
	rotateDeg: "rotate",
	setRotationDeg: "setRotation",
	getRotationDeg: "getRotation"
});
var Container = class extends Node {
	constructor() {
		super(...arguments);
		this.children = [];
	}
	getChildren(filterFunc) {
		const children = this.children || [];
		if (filterFunc) return children.filter(filterFunc);
		return children;
	}
	hasChildren() {
		return this.getChildren().length > 0;
	}
	removeChildren() {
		this.getChildren().forEach((child) => {
			child.parent = null;
			child.index = 0;
			child.remove();
		});
		this.children = [];
		this._requestDraw();
		return this;
	}
	destroyChildren() {
		this.getChildren().forEach((child) => {
			child.parent = null;
			child.index = 0;
			child.destroy();
		});
		this.children = [];
		this._requestDraw();
		return this;
	}
	add(...children) {
		if (children.length === 0) return this;
		if (children.length > 1) {
			for (let i = 0; i < children.length; i++) this.add(children[i]);
			return this;
		}
		const child = children[0];
		if (child.getParent()) {
			child.moveTo(this);
			return this;
		}
		this._validateAdd(child);
		child.index = this.getChildren().length;
		child.parent = this;
		child._clearCaches();
		this.getChildren().push(child);
		this._fire("add", { child });
		this._requestDraw();
		return this;
	}
	destroy() {
		if (this.hasChildren()) this.destroyChildren();
		super.destroy();
		return this;
	}
	find(selector) {
		return this._generalFind(selector, false);
	}
	findOne(selector) {
		const result = this._generalFind(selector, true);
		return result.length > 0 ? result[0] : void 0;
	}
	_generalFind(selector, findOne) {
		const retArr = [];
		this._descendants((node) => {
			const valid = node._isMatch(selector);
			if (valid) retArr.push(node);
			if (valid && findOne) return true;
			return false;
		});
		return retArr;
	}
	_descendants(fn) {
		let shouldStop = false;
		const children = this.getChildren();
		for (const child of children) {
			shouldStop = fn(child);
			if (shouldStop) return true;
			if (!child.hasChildren()) continue;
			shouldStop = child._descendants(fn);
			if (shouldStop) return true;
		}
		return false;
	}
	toObject() {
		const obj = Node.prototype.toObject.call(this);
		obj.children = [];
		this.getChildren().forEach((child) => {
			obj.children.push(child.toObject());
		});
		return obj;
	}
	isAncestorOf(node) {
		let parent = node.getParent();
		while (parent) {
			if (parent._id === this._id) return true;
			parent = parent.getParent();
		}
		return false;
	}
	clone(obj) {
		const node = Node.prototype.clone.call(this, obj);
		this.getChildren().forEach(function(no) {
			node.add(no.clone());
		});
		return node;
	}
	getAllIntersections(pos) {
		const arr = [];
		this.find("Shape").forEach((shape) => {
			if (shape.isVisible() && shape.intersects(pos)) arr.push(shape);
		});
		return arr;
	}
	_clearSelfAndDescendantCache(attr) {
		var _a;
		super._clearSelfAndDescendantCache(attr);
		if (this.isCached()) return;
		(_a = this.children) === null || _a === void 0 || _a.forEach(function(node) {
			node._clearSelfAndDescendantCache(attr);
		});
	}
	_setChildrenIndices() {
		var _a;
		(_a = this.children) === null || _a === void 0 || _a.forEach(function(child, n) {
			child.index = n;
		});
		this._requestDraw();
	}
	drawScene(can, top, bufferCanvas) {
		const layer = this.getLayer(), canvas = can || layer && layer.getCanvas(), context = canvas && canvas.getContext(), cachedCanvas = this._getCanvasCache(), cachedSceneCanvas = cachedCanvas && cachedCanvas.scene;
		const caching = canvas && canvas.isCache;
		if (!this.isVisible() && !caching) return this;
		if (cachedSceneCanvas) {
			context.save();
			const m = this.getAbsoluteTransform(top).getMatrix();
			context.transform(m[0], m[1], m[2], m[3], m[4], m[5]);
			this._drawCachedSceneCanvas(context);
			context.restore();
		} else this._drawChildren("drawScene", canvas, top, bufferCanvas);
		return this;
	}
	drawHit(can, top) {
		if (!this.shouldDrawHit(top)) return this;
		const layer = this.getLayer(), canvas = can || layer && layer.hitCanvas, context = canvas && canvas.getContext(), cachedCanvas = this._getCanvasCache();
		if (cachedCanvas && cachedCanvas.hit) {
			context.save();
			const m = this.getAbsoluteTransform(top).getMatrix();
			context.transform(m[0], m[1], m[2], m[3], m[4], m[5]);
			this._drawCachedHitCanvas(context);
			context.restore();
		} else this._drawChildren("drawHit", canvas, top);
		return this;
	}
	_drawChildren(drawMethod, canvas, top, bufferCanvas) {
		var _a;
		const context = canvas && canvas.getContext(), clipWidth = this.clipWidth(), clipHeight = this.clipHeight(), clipFunc = this.clipFunc(), hasClip = typeof clipWidth === "number" && typeof clipHeight === "number" || clipFunc;
		const selfCache = top === this;
		if (hasClip) {
			context.save();
			const transform = this.getAbsoluteTransform(top);
			let m = transform.getMatrix();
			context.transform(m[0], m[1], m[2], m[3], m[4], m[5]);
			context.beginPath();
			let clipArgs;
			if (clipFunc) clipArgs = clipFunc.call(this, context, this);
			else {
				const clipX = this.clipX();
				const clipY = this.clipY();
				context.rect(clipX || 0, clipY || 0, clipWidth, clipHeight);
			}
			context.clip.apply(context, clipArgs);
			m = transform.copy().invert().getMatrix();
			context.transform(m[0], m[1], m[2], m[3], m[4], m[5]);
		}
		const hasComposition = !selfCache && this.globalCompositeOperation() !== "source-over" && drawMethod === "drawScene";
		if (hasComposition) {
			context.save();
			context._applyGlobalCompositeOperation(this);
		}
		(_a = this.children) === null || _a === void 0 || _a.forEach(function(child) {
			child[drawMethod](canvas, top, bufferCanvas);
		});
		if (hasComposition) context.restore();
		if (hasClip) context.restore();
	}
	getClientRect(config = {}) {
		var _a;
		const skipTransform = config.skipTransform;
		const relativeTo = config.relativeTo;
		let minX, minY, maxX, maxY;
		let selfRect = {
			x: Infinity,
			y: Infinity,
			width: 0,
			height: 0
		};
		const that = this;
		(_a = this.children) === null || _a === void 0 || _a.forEach(function(child) {
			if (!child.visible()) return;
			const rect = child.getClientRect({
				relativeTo: that,
				skipShadow: config.skipShadow,
				skipStroke: config.skipStroke
			});
			if (rect.width === 0 && rect.height === 0) return;
			if (minX === void 0) {
				minX = rect.x;
				minY = rect.y;
				maxX = rect.x + rect.width;
				maxY = rect.y + rect.height;
			} else {
				minX = Math.min(minX, rect.x);
				minY = Math.min(minY, rect.y);
				maxX = Math.max(maxX, rect.x + rect.width);
				maxY = Math.max(maxY, rect.y + rect.height);
			}
		});
		const shapes$1 = this.find("Shape");
		let hasVisible = false;
		for (let i = 0; i < shapes$1.length; i++) if (shapes$1[i]._isVisible(this)) {
			hasVisible = true;
			break;
		}
		if (hasVisible && minX !== void 0) selfRect = {
			x: minX,
			y: minY,
			width: maxX - minX,
			height: maxY - minY
		};
		else selfRect = {
			x: 0,
			y: 0,
			width: 0,
			height: 0
		};
		if (!skipTransform) return this._transformedRect(selfRect, relativeTo);
		return selfRect;
	}
};
Factory.addComponentsGetterSetter(Container, "clip", [
	"x",
	"y",
	"width",
	"height"
]);
Factory.addGetterSetter(Container, "clipX", void 0, getNumberValidator());
Factory.addGetterSetter(Container, "clipY", void 0, getNumberValidator());
Factory.addGetterSetter(Container, "clipWidth", void 0, getNumberValidator());
Factory.addGetterSetter(Container, "clipHeight", void 0, getNumberValidator());
Factory.addGetterSetter(Container, "clipFunc");
var Captures = /* @__PURE__ */ new Map();
var SUPPORT_POINTER_EVENTS = Konva$2._global["PointerEvent"] !== void 0;
function getCapturedShape(pointerId) {
	return Captures.get(pointerId);
}
function createEvent(evt) {
	return {
		evt,
		pointerId: evt.pointerId
	};
}
function hasPointerCapture(pointerId, shape) {
	return Captures.get(pointerId) === shape;
}
function setPointerCapture(pointerId, shape) {
	releaseCapture(pointerId);
	if (!shape.getStage()) return;
	Captures.set(pointerId, shape);
	if (SUPPORT_POINTER_EVENTS) shape._fire("gotpointercapture", createEvent(new PointerEvent("gotpointercapture")));
}
function releaseCapture(pointerId, target) {
	const shape = Captures.get(pointerId);
	if (!shape) return;
	const stage = shape.getStage();
	if (stage && stage.content) {}
	Captures.delete(pointerId);
	if (SUPPORT_POINTER_EVENTS) shape._fire("lostpointercapture", createEvent(new PointerEvent("lostpointercapture")));
}
var STAGE = "Stage", STRING = "string", PX = "px", MOUSEOUT = "mouseout", MOUSELEAVE = "mouseleave", MOUSEOVER = "mouseover", MOUSEENTER = "mouseenter", MOUSEMOVE = "mousemove", MOUSEDOWN = "mousedown", MOUSEUP = "mouseup", POINTERMOVE = "pointermove", POINTERDOWN = "pointerdown", POINTERUP = "pointerup", POINTERCANCEL = "pointercancel", LOSTPOINTERCAPTURE = "lostpointercapture", POINTEROUT = "pointerout", POINTERLEAVE = "pointerleave", POINTEROVER = "pointerover", POINTERENTER = "pointerenter", CONTEXTMENU = "contextmenu", TOUCHSTART = "touchstart", TOUCHEND = "touchend", TOUCHMOVE = "touchmove", TOUCHCANCEL = "touchcancel", WHEEL = "wheel", MAX_LAYERS_NUMBER = 5, EVENTS = [
	[MOUSEENTER, "_pointerenter"],
	[MOUSEDOWN, "_pointerdown"],
	[MOUSEMOVE, "_pointermove"],
	[MOUSEUP, "_pointerup"],
	[MOUSELEAVE, "_pointerleave"],
	[TOUCHSTART, "_pointerdown"],
	[TOUCHMOVE, "_pointermove"],
	[TOUCHEND, "_pointerup"],
	[TOUCHCANCEL, "_pointercancel"],
	[MOUSEOVER, "_pointerover"],
	[WHEEL, "_wheel"],
	[CONTEXTMENU, "_contextmenu"],
	[POINTERDOWN, "_pointerdown"],
	[POINTERMOVE, "_pointermove"],
	[POINTERUP, "_pointerup"],
	[POINTERCANCEL, "_pointercancel"],
	[POINTERLEAVE, "_pointerleave"],
	[LOSTPOINTERCAPTURE, "_lostpointercapture"]
];
var EVENTS_MAP = {
	mouse: {
		[POINTEROUT]: MOUSEOUT,
		[POINTERLEAVE]: MOUSELEAVE,
		[POINTEROVER]: MOUSEOVER,
		[POINTERENTER]: MOUSEENTER,
		[POINTERMOVE]: MOUSEMOVE,
		[POINTERDOWN]: MOUSEDOWN,
		[POINTERUP]: MOUSEUP,
		[POINTERCANCEL]: "mousecancel",
		pointerclick: "click",
		pointerdblclick: "dblclick"
	},
	touch: {
		[POINTEROUT]: "touchout",
		[POINTERLEAVE]: "touchleave",
		[POINTEROVER]: "touchover",
		[POINTERENTER]: "touchenter",
		[POINTERMOVE]: TOUCHMOVE,
		[POINTERDOWN]: TOUCHSTART,
		[POINTERUP]: TOUCHEND,
		[POINTERCANCEL]: TOUCHCANCEL,
		pointerclick: "tap",
		pointerdblclick: "dbltap"
	},
	pointer: {
		[POINTEROUT]: POINTEROUT,
		[POINTERLEAVE]: POINTERLEAVE,
		[POINTEROVER]: POINTEROVER,
		[POINTERENTER]: POINTERENTER,
		[POINTERMOVE]: POINTERMOVE,
		[POINTERDOWN]: POINTERDOWN,
		[POINTERUP]: POINTERUP,
		[POINTERCANCEL]: POINTERCANCEL,
		pointerclick: "pointerclick",
		pointerdblclick: "pointerdblclick"
	}
};
var getEventType = (type) => {
	if (type.indexOf("pointer") >= 0) return "pointer";
	if (type.indexOf("touch") >= 0) return "touch";
	return "mouse";
};
var getEventsMap = (eventType) => {
	const type = getEventType(eventType);
	if (type === "pointer") return Konva$2.pointerEventsEnabled && EVENTS_MAP.pointer;
	if (type === "touch") return EVENTS_MAP.touch;
	if (type === "mouse") return EVENTS_MAP.mouse;
};
function checkNoClip(attrs = {}) {
	if (attrs.clipFunc || attrs.clipWidth || attrs.clipHeight) Util.warn("Stage does not support clipping. Please use clip for Layers or Groups.");
	return attrs;
}
var NO_POINTERS_MESSAGE = `Pointer position is missing and not registered by the stage. Looks like it is outside of the stage container. You can set it manually from event: stage.setPointersPositions(event);`;
const stages = [];
var Stage = class extends Container {
	constructor(config) {
		super(checkNoClip(config));
		this._pointerPositions = [];
		this._changedPointerPositions = [];
		this._buildDOM();
		this._bindContentEvents();
		stages.push(this);
		this.on("widthChange.konva heightChange.konva", this._resizeDOM);
		this.on("visibleChange.konva", this._checkVisibility);
		this.on("clipWidthChange.konva clipHeightChange.konva clipFuncChange.konva", () => {
			checkNoClip(this.attrs);
		});
		this._checkVisibility();
	}
	_validateAdd(child) {
		const isLayer = child.getType() === "Layer";
		const isFastLayer = child.getType() === "FastLayer";
		if (!(isLayer || isFastLayer)) Util.throw("You may only add layers to the stage.");
	}
	_checkVisibility() {
		if (!this.content) return;
		const style = this.visible() ? "" : "none";
		this.content.style.display = style;
	}
	setContainer(container) {
		if (typeof container === STRING) {
			let id;
			if (container.charAt(0) === ".") {
				const className = container.slice(1);
				container = document.getElementsByClassName(className)[0];
			} else {
				if (container.charAt(0) !== "#") id = container;
				else id = container.slice(1);
				container = document.getElementById(id);
			}
			if (!container) throw "Can not find container in document with id " + id;
		}
		this._setAttr("container", container);
		if (this.content) {
			if (this.content.parentElement) this.content.parentElement.removeChild(this.content);
			container.appendChild(this.content);
		}
		return this;
	}
	shouldDrawHit() {
		return true;
	}
	clear() {
		const layers = this.children, len = layers.length;
		for (let n = 0; n < len; n++) layers[n].clear();
		return this;
	}
	clone(obj) {
		if (!obj) obj = {};
		obj.container = typeof document !== "undefined" && document.createElement("div");
		return Container.prototype.clone.call(this, obj);
	}
	destroy() {
		super.destroy();
		const content = this.content;
		if (content && Util._isInDocument(content)) this.container().removeChild(content);
		const index = stages.indexOf(this);
		if (index > -1) stages.splice(index, 1);
		Util.releaseCanvas(this.bufferCanvas._canvas, this.bufferHitCanvas._canvas);
		return this;
	}
	getPointerPosition() {
		const pos = this._pointerPositions[0] || this._changedPointerPositions[0];
		if (!pos) {
			Util.warn(NO_POINTERS_MESSAGE);
			return null;
		}
		return {
			x: pos.x,
			y: pos.y
		};
	}
	_getPointerById(id) {
		return this._pointerPositions.find((p) => p.id === id);
	}
	getPointersPositions() {
		return this._pointerPositions;
	}
	getStage() {
		return this;
	}
	getContent() {
		return this.content;
	}
	_toKonvaCanvas(config) {
		config = { ...config };
		config.x = config.x || 0;
		config.y = config.y || 0;
		config.width = config.width || this.width();
		config.height = config.height || this.height();
		const canvas = new SceneCanvas({
			width: config.width,
			height: config.height,
			pixelRatio: config.pixelRatio || 1
		});
		const _context = canvas.getContext()._context;
		const layers = this.children;
		if (config.x || config.y) _context.translate(-1 * config.x, -1 * config.y);
		layers.forEach(function(layer) {
			if (!layer.isVisible()) return;
			const layerCanvas = layer._toKonvaCanvas(config);
			_context.drawImage(layerCanvas._canvas, config.x, config.y, layerCanvas.getWidth() / layerCanvas.getPixelRatio(), layerCanvas.getHeight() / layerCanvas.getPixelRatio());
		});
		return canvas;
	}
	getIntersection(pos) {
		if (!pos) return null;
		const layers = this.children, end = layers.length - 1;
		for (let n = end; n >= 0; n--) {
			const shape = layers[n].getIntersection(pos);
			if (shape) return shape;
		}
		return null;
	}
	_resizeDOM() {
		const width = this.width();
		const height = this.height();
		if (this.content) {
			this.content.style.width = width + PX;
			this.content.style.height = height + PX;
		}
		this.bufferCanvas.setSize(width, height);
		this.bufferHitCanvas.setSize(width, height);
		this.children.forEach((layer) => {
			layer.setSize({
				width,
				height
			});
			layer.draw();
		});
	}
	add(layer, ...rest) {
		if (arguments.length > 1) {
			for (let i = 0; i < arguments.length; i++) this.add(arguments[i]);
			return this;
		}
		super.add(layer);
		const length$1 = this.children.length;
		if (length$1 > MAX_LAYERS_NUMBER) Util.warn("The stage has " + length$1 + " layers. Recommended maximum number of layers is 3-5. Adding more layers into the stage may drop the performance. Rethink your tree structure, you can use Konva.Group.");
		layer.setSize({
			width: this.width(),
			height: this.height()
		});
		layer.draw();
		if (Konva$2.isBrowser) this.content.appendChild(layer.canvas._canvas);
		return this;
	}
	getParent() {
		return null;
	}
	getLayer() {
		return null;
	}
	hasPointerCapture(pointerId) {
		return hasPointerCapture(pointerId, this);
	}
	setPointerCapture(pointerId) {
		setPointerCapture(pointerId, this);
	}
	releaseCapture(pointerId) {
		releaseCapture(pointerId, this);
	}
	getLayers() {
		return this.children;
	}
	_bindContentEvents() {
		if (!Konva$2.isBrowser) return;
		EVENTS.forEach(([event, methodName]) => {
			this.content.addEventListener(event, (evt) => {
				this[methodName](evt);
			}, { passive: false });
		});
	}
	_pointerenter(evt) {
		this.setPointersPositions(evt);
		const events = getEventsMap(evt.type);
		if (events) this._fire(events.pointerenter, {
			evt,
			target: this,
			currentTarget: this
		});
	}
	_pointerover(evt) {
		this.setPointersPositions(evt);
		const events = getEventsMap(evt.type);
		if (events) this._fire(events.pointerover, {
			evt,
			target: this,
			currentTarget: this
		});
	}
	_getTargetShape(evenType) {
		let shape = this[evenType + "targetShape"];
		if (shape && !shape.getStage()) shape = null;
		return shape;
	}
	_pointerleave(evt) {
		const events = getEventsMap(evt.type);
		const eventType = getEventType(evt.type);
		if (!events) return;
		this.setPointersPositions(evt);
		const targetShape = this._getTargetShape(eventType);
		const eventsEnabled = !(Konva$2.isDragging() || Konva$2.isTransforming()) || Konva$2.hitOnDragEnabled;
		if (targetShape && eventsEnabled) {
			targetShape._fireAndBubble(events.pointerout, { evt });
			targetShape._fireAndBubble(events.pointerleave, { evt });
			this._fire(events.pointerleave, {
				evt,
				target: this,
				currentTarget: this
			});
			this[eventType + "targetShape"] = null;
		} else if (eventsEnabled) {
			this._fire(events.pointerleave, {
				evt,
				target: this,
				currentTarget: this
			});
			this._fire(events.pointerout, {
				evt,
				target: this,
				currentTarget: this
			});
		}
		this.pointerPos = null;
		this._pointerPositions = [];
	}
	_pointerdown(evt) {
		const events = getEventsMap(evt.type);
		const eventType = getEventType(evt.type);
		if (!events) return;
		this.setPointersPositions(evt);
		let triggeredOnShape = false;
		this._changedPointerPositions.forEach((pos) => {
			const shape = this.getIntersection(pos);
			DD.justDragged = false;
			Konva$2["_" + eventType + "ListenClick"] = true;
			if (!shape || !shape.isListening()) {
				this[eventType + "ClickStartShape"] = void 0;
				return;
			}
			if (Konva$2.capturePointerEventsEnabled) shape.setPointerCapture(pos.id);
			this[eventType + "ClickStartShape"] = shape;
			shape._fireAndBubble(events.pointerdown, {
				evt,
				pointerId: pos.id
			});
			triggeredOnShape = true;
			const isTouch = evt.type.indexOf("touch") >= 0;
			if (shape.preventDefault() && evt.cancelable && isTouch) evt.preventDefault();
		});
		if (!triggeredOnShape) this._fire(events.pointerdown, {
			evt,
			target: this,
			currentTarget: this,
			pointerId: this._pointerPositions[0].id
		});
	}
	_pointermove(evt) {
		const events = getEventsMap(evt.type);
		const eventType = getEventType(evt.type);
		if (!events) return;
		const isTouchPointer = evt.type.indexOf("touch") >= 0 || evt.pointerType === "touch";
		if (Konva$2.isDragging() && DD.node.preventDefault() && evt.cancelable && isTouchPointer) evt.preventDefault();
		this.setPointersPositions(evt);
		if (!(!(Konva$2.isDragging() || Konva$2.isTransforming()) || Konva$2.hitOnDragEnabled)) return;
		const processedShapesIds = {};
		let triggeredOnShape = false;
		const targetShape = this._getTargetShape(eventType);
		this._changedPointerPositions.forEach((pos) => {
			const shape = getCapturedShape(pos.id) || this.getIntersection(pos);
			const pointerId = pos.id;
			const event = {
				evt,
				pointerId
			};
			const differentTarget = targetShape !== shape;
			if (differentTarget && targetShape) {
				targetShape._fireAndBubble(events.pointerout, { ...event }, shape);
				targetShape._fireAndBubble(events.pointerleave, { ...event }, shape);
			}
			if (shape) {
				if (processedShapesIds[shape._id]) return;
				processedShapesIds[shape._id] = true;
			}
			if (shape && shape.isListening()) {
				triggeredOnShape = true;
				if (differentTarget) {
					shape._fireAndBubble(events.pointerover, { ...event }, targetShape);
					shape._fireAndBubble(events.pointerenter, { ...event }, targetShape);
					this[eventType + "targetShape"] = shape;
				}
				shape._fireAndBubble(events.pointermove, { ...event });
			} else if (targetShape) {
				this._fire(events.pointerover, {
					evt,
					target: this,
					currentTarget: this,
					pointerId
				});
				this[eventType + "targetShape"] = null;
			}
		});
		if (!triggeredOnShape) this._fire(events.pointermove, {
			evt,
			target: this,
			currentTarget: this,
			pointerId: this._changedPointerPositions[0].id
		});
	}
	_pointerup(evt) {
		const events = getEventsMap(evt.type);
		const eventType = getEventType(evt.type);
		if (!events) return;
		this.setPointersPositions(evt);
		const clickStartShape = this[eventType + "ClickStartShape"];
		const clickEndShape = this[eventType + "ClickEndShape"];
		const processedShapesIds = {};
		let skipPointerUpTrigger = false;
		this._changedPointerPositions.forEach((pos) => {
			const shape = getCapturedShape(pos.id) || this.getIntersection(pos);
			if (shape) {
				shape.releaseCapture(pos.id);
				if (processedShapesIds[shape._id]) return;
				processedShapesIds[shape._id] = true;
			}
			const pointerId = pos.id;
			const event = {
				evt,
				pointerId
			};
			let fireDblClick = false;
			if (Konva$2["_" + eventType + "InDblClickWindow"]) {
				fireDblClick = true;
				clearTimeout(this[eventType + "DblTimeout"]);
			} else if (!DD.justDragged) {
				Konva$2["_" + eventType + "InDblClickWindow"] = true;
				clearTimeout(this[eventType + "DblTimeout"]);
			}
			this[eventType + "DblTimeout"] = setTimeout(function() {
				Konva$2["_" + eventType + "InDblClickWindow"] = false;
			}, Konva$2.dblClickWindow);
			if (shape && shape.isListening()) {
				skipPointerUpTrigger = true;
				this[eventType + "ClickEndShape"] = shape;
				shape._fireAndBubble(events.pointerup, { ...event });
				if (Konva$2["_" + eventType + "ListenClick"] && clickStartShape && clickStartShape === shape) {
					shape._fireAndBubble(events.pointerclick, { ...event });
					if (fireDblClick && clickEndShape && clickEndShape === shape) shape._fireAndBubble(events.pointerdblclick, { ...event });
				}
			} else {
				this[eventType + "ClickEndShape"] = null;
				if (!skipPointerUpTrigger) {
					this._fire(events.pointerup, {
						evt,
						target: this,
						currentTarget: this,
						pointerId: this._changedPointerPositions[0].id
					});
					skipPointerUpTrigger = true;
				}
				if (Konva$2["_" + eventType + "ListenClick"]) this._fire(events.pointerclick, {
					evt,
					target: this,
					currentTarget: this,
					pointerId
				});
				if (fireDblClick) this._fire(events.pointerdblclick, {
					evt,
					target: this,
					currentTarget: this,
					pointerId
				});
			}
		});
		if (!skipPointerUpTrigger) this._fire(events.pointerup, {
			evt,
			target: this,
			currentTarget: this,
			pointerId: this._changedPointerPositions[0].id
		});
		Konva$2["_" + eventType + "ListenClick"] = false;
		if (evt.cancelable && eventType !== "touch" && eventType !== "pointer") evt.preventDefault();
	}
	_contextmenu(evt) {
		this.setPointersPositions(evt);
		const shape = this.getIntersection(this.getPointerPosition());
		if (shape && shape.isListening()) shape._fireAndBubble(CONTEXTMENU, { evt });
		else this._fire(CONTEXTMENU, {
			evt,
			target: this,
			currentTarget: this
		});
	}
	_wheel(evt) {
		this.setPointersPositions(evt);
		const shape = this.getIntersection(this.getPointerPosition());
		if (shape && shape.isListening()) shape._fireAndBubble(WHEEL, { evt });
		else this._fire(WHEEL, {
			evt,
			target: this,
			currentTarget: this
		});
	}
	_pointercancel(evt) {
		this.setPointersPositions(evt);
		const shape = getCapturedShape(evt.pointerId) || this.getIntersection(this.getPointerPosition());
		if (shape) shape._fireAndBubble(POINTERUP, createEvent(evt));
		releaseCapture(evt.pointerId);
	}
	_lostpointercapture(evt) {
		releaseCapture(evt.pointerId);
	}
	setPointersPositions(evt) {
		const contentPosition = this._getContentPosition();
		let x = null, y = null;
		evt = evt ? evt : window.event;
		if (evt.touches !== void 0) {
			this._pointerPositions = [];
			this._changedPointerPositions = [];
			Array.prototype.forEach.call(evt.touches, (touch) => {
				this._pointerPositions.push({
					id: touch.identifier,
					x: (touch.clientX - contentPosition.left) / contentPosition.scaleX,
					y: (touch.clientY - contentPosition.top) / contentPosition.scaleY
				});
			});
			Array.prototype.forEach.call(evt.changedTouches || evt.touches, (touch) => {
				this._changedPointerPositions.push({
					id: touch.identifier,
					x: (touch.clientX - contentPosition.left) / contentPosition.scaleX,
					y: (touch.clientY - contentPosition.top) / contentPosition.scaleY
				});
			});
		} else {
			x = (evt.clientX - contentPosition.left) / contentPosition.scaleX;
			y = (evt.clientY - contentPosition.top) / contentPosition.scaleY;
			this.pointerPos = {
				x,
				y
			};
			this._pointerPositions = [{
				x,
				y,
				id: Util._getFirstPointerId(evt)
			}];
			this._changedPointerPositions = [{
				x,
				y,
				id: Util._getFirstPointerId(evt)
			}];
		}
	}
	_setPointerPosition(evt) {
		Util.warn("Method _setPointerPosition is deprecated. Use \"stage.setPointersPositions(event)\" instead.");
		this.setPointersPositions(evt);
	}
	_getContentPosition() {
		if (!this.content || !this.content.getBoundingClientRect) return {
			top: 0,
			left: 0,
			scaleX: 1,
			scaleY: 1
		};
		const rect = this.content.getBoundingClientRect();
		return {
			top: rect.top,
			left: rect.left,
			scaleX: rect.width / this.content.clientWidth || 1,
			scaleY: rect.height / this.content.clientHeight || 1
		};
	}
	_buildDOM() {
		this.bufferCanvas = new SceneCanvas({
			width: this.width(),
			height: this.height()
		});
		this.bufferHitCanvas = new HitCanvas({
			pixelRatio: 1,
			width: this.width(),
			height: this.height()
		});
		if (!Konva$2.isBrowser) return;
		const container = this.container();
		if (!container) throw "Stage has no container. A container is required.";
		container.innerHTML = "";
		this.content = document.createElement("div");
		this.content.style.position = "relative";
		this.content.style.userSelect = "none";
		this.content.className = "konvajs-content";
		this.content.setAttribute("role", "presentation");
		container.appendChild(this.content);
		this._resizeDOM();
	}
	cache() {
		Util.warn("Cache function is not allowed for stage. You may use cache only for layers, groups and shapes.");
		return this;
	}
	clearCache() {
		return this;
	}
	batchDraw() {
		this.getChildren().forEach(function(layer) {
			layer.batchDraw();
		});
		return this;
	}
};
Stage.prototype.nodeType = STAGE;
_registerNode(Stage);
Factory.addGetterSetter(Stage, "container");
if (Konva$2.isBrowser) document.addEventListener("visibilitychange", () => {
	stages.forEach((stage) => {
		stage.batchDraw();
	});
});
var HAS_SHADOW = "hasShadow";
var SHADOW_RGBA = "shadowRGBA";
var patternImage = "patternImage";
var linearGradient = "linearGradient";
var radialGradient = "radialGradient";
var dummyContext$1;
function getDummyContext$1() {
	if (dummyContext$1) return dummyContext$1;
	dummyContext$1 = Util.createCanvasElement().getContext("2d");
	return dummyContext$1;
}
const shapes = {};
function _fillFunc$2(context) {
	const fillRule = this.attrs.fillRule;
	if (fillRule) context.fill(fillRule);
	else context.fill();
}
function _strokeFunc$2(context) {
	context.stroke();
}
function _fillFuncHit(context) {
	const fillRule = this.attrs.fillRule;
	if (fillRule) context.fill(fillRule);
	else context.fill();
}
function _strokeFuncHit(context) {
	context.stroke();
}
function _clearHasShadowCache() {
	this._clearCache(HAS_SHADOW);
}
function _clearGetShadowRGBACache() {
	this._clearCache(SHADOW_RGBA);
}
function _clearFillPatternCache() {
	this._clearCache(patternImage);
}
function _clearLinearGradientCache() {
	this._clearCache(linearGradient);
}
function _clearRadialGradientCache() {
	this._clearCache(radialGradient);
}
var Shape = class extends Node {
	constructor(config) {
		super(config);
		let key;
		let attempts = 0;
		while (true) {
			key = Util.getHitColor();
			if (key && !(key in shapes)) break;
			attempts++;
			if (attempts >= 1e4) {
				Util.warn("Failed to find a unique color key for a shape. Konva may work incorrectly. Most likely your browser is using canvas farbling. Consider disabling it.");
				key = Util.getRandomColor();
				break;
			}
		}
		this.colorKey = key;
		shapes[key] = this;
	}
	getContext() {
		Util.warn("shape.getContext() method is deprecated. Please do not use it.");
		return this.getLayer().getContext();
	}
	getCanvas() {
		Util.warn("shape.getCanvas() method is deprecated. Please do not use it.");
		return this.getLayer().getCanvas();
	}
	getSceneFunc() {
		return this.attrs.sceneFunc || this["_sceneFunc"];
	}
	getHitFunc() {
		return this.attrs.hitFunc || this["_hitFunc"];
	}
	hasShadow() {
		return this._getCache(HAS_SHADOW, this._hasShadow);
	}
	_hasShadow() {
		return this.shadowEnabled() && this.shadowOpacity() !== 0 && !!(this.shadowColor() || this.shadowBlur() || this.shadowOffsetX() || this.shadowOffsetY());
	}
	_getFillPattern() {
		return this._getCache(patternImage, this.__getFillPattern);
	}
	__getFillPattern() {
		if (this.fillPatternImage()) {
			const pattern = getDummyContext$1().createPattern(this.fillPatternImage(), this.fillPatternRepeat() || "repeat");
			if (pattern && pattern.setTransform) {
				const tr = new Transform();
				tr.translate(this.fillPatternX(), this.fillPatternY());
				tr.rotate(Konva$2.getAngle(this.fillPatternRotation()));
				tr.scale(this.fillPatternScaleX(), this.fillPatternScaleY());
				tr.translate(-1 * this.fillPatternOffsetX(), -1 * this.fillPatternOffsetY());
				const m = tr.getMatrix();
				const matrix = typeof DOMMatrix === "undefined" ? {
					a: m[0],
					b: m[1],
					c: m[2],
					d: m[3],
					e: m[4],
					f: m[5]
				} : new DOMMatrix(m);
				pattern.setTransform(matrix);
			}
			return pattern;
		}
	}
	_getLinearGradient() {
		return this._getCache(linearGradient, this.__getLinearGradient);
	}
	__getLinearGradient() {
		const colorStops = this.fillLinearGradientColorStops();
		if (colorStops) {
			const ctx = getDummyContext$1();
			const start = this.fillLinearGradientStartPoint();
			const end = this.fillLinearGradientEndPoint();
			const grd = ctx.createLinearGradient(start.x, start.y, end.x, end.y);
			for (let n = 0; n < colorStops.length; n += 2) grd.addColorStop(colorStops[n], colorStops[n + 1]);
			return grd;
		}
	}
	_getRadialGradient() {
		return this._getCache(radialGradient, this.__getRadialGradient);
	}
	__getRadialGradient() {
		const colorStops = this.fillRadialGradientColorStops();
		if (colorStops) {
			const ctx = getDummyContext$1();
			const start = this.fillRadialGradientStartPoint();
			const end = this.fillRadialGradientEndPoint();
			const grd = ctx.createRadialGradient(start.x, start.y, this.fillRadialGradientStartRadius(), end.x, end.y, this.fillRadialGradientEndRadius());
			for (let n = 0; n < colorStops.length; n += 2) grd.addColorStop(colorStops[n], colorStops[n + 1]);
			return grd;
		}
	}
	getShadowRGBA() {
		return this._getCache(SHADOW_RGBA, this._getShadowRGBA);
	}
	_getShadowRGBA() {
		if (!this.hasShadow()) return;
		const rgba = Util.colorToRGBA(this.shadowColor());
		if (rgba) return "rgba(" + rgba.r + "," + rgba.g + "," + rgba.b + "," + rgba.a * (this.shadowOpacity() || 1) + ")";
	}
	hasFill() {
		return this._calculate("hasFill", [
			"fillEnabled",
			"fill",
			"fillPatternImage",
			"fillLinearGradientColorStops",
			"fillRadialGradientColorStops"
		], () => {
			return this.fillEnabled() && !!(this.fill() || this.fillPatternImage() || this.fillLinearGradientColorStops() || this.fillRadialGradientColorStops());
		});
	}
	hasStroke() {
		return this._calculate("hasStroke", [
			"strokeEnabled",
			"strokeWidth",
			"stroke",
			"strokeLinearGradientColorStops"
		], () => {
			return this.strokeEnabled() && this.strokeWidth() && !!(this.stroke() || this.strokeLinearGradientColorStops());
		});
	}
	hasHitStroke() {
		const width = this.hitStrokeWidth();
		if (width === "auto") return this.hasStroke();
		return this.strokeEnabled() && !!width;
	}
	intersects(point) {
		const stage = this.getStage();
		if (!stage) return false;
		const bufferHitCanvas = stage.bufferHitCanvas;
		bufferHitCanvas.getContext().clear();
		this.drawHit(bufferHitCanvas, void 0, true);
		return bufferHitCanvas.context.getImageData(Math.round(point.x), Math.round(point.y), 1, 1).data[3] > 0;
	}
	destroy() {
		Node.prototype.destroy.call(this);
		delete shapes[this.colorKey];
		delete this.colorKey;
		return this;
	}
	_useBufferCanvas(forceFill) {
		var _a;
		if (!((_a = this.attrs.perfectDrawEnabled) !== null && _a !== void 0 ? _a : true)) return false;
		const hasFill = forceFill || this.hasFill();
		const hasStroke = this.hasStroke();
		const isTransparent = this.getAbsoluteOpacity() !== 1;
		if (hasFill && hasStroke && isTransparent) return true;
		const hasShadow = this.hasShadow();
		const strokeForShadow = this.shadowForStrokeEnabled();
		if (hasFill && hasStroke && hasShadow && strokeForShadow) return true;
		return false;
	}
	setStrokeHitEnabled(val) {
		Util.warn("strokeHitEnabled property is deprecated. Please use hitStrokeWidth instead.");
		if (val) this.hitStrokeWidth("auto");
		else this.hitStrokeWidth(0);
	}
	getStrokeHitEnabled() {
		if (this.hitStrokeWidth() === 0) return false;
		else return true;
	}
	getSelfRect() {
		const size = this.size();
		return {
			x: this._centroid ? -size.width / 2 : 0,
			y: this._centroid ? -size.height / 2 : 0,
			width: size.width,
			height: size.height
		};
	}
	getClientRect(config = {}) {
		let hasCachedParent = false;
		let parent = this.getParent();
		while (parent) {
			if (parent.isCached()) {
				hasCachedParent = true;
				break;
			}
			parent = parent.getParent();
		}
		const skipTransform = config.skipTransform;
		const relativeTo = config.relativeTo || hasCachedParent && this.getStage() || void 0;
		const fillRect = this.getSelfRect();
		const strokeWidth = !config.skipStroke && this.hasStroke() && this.strokeWidth() || 0;
		const fillAndStrokeWidth = fillRect.width + strokeWidth;
		const fillAndStrokeHeight = fillRect.height + strokeWidth;
		const applyShadow = !config.skipShadow && this.hasShadow();
		const shadowOffsetX = applyShadow ? this.shadowOffsetX() : 0;
		const shadowOffsetY = applyShadow ? this.shadowOffsetY() : 0;
		const preWidth = fillAndStrokeWidth + Math.abs(shadowOffsetX);
		const preHeight = fillAndStrokeHeight + Math.abs(shadowOffsetY);
		const blurRadius = applyShadow && this.shadowBlur() || 0;
		const rect = {
			width: preWidth + blurRadius * 2,
			height: preHeight + blurRadius * 2,
			x: -(strokeWidth / 2 + blurRadius) + Math.min(shadowOffsetX, 0) + fillRect.x,
			y: -(strokeWidth / 2 + blurRadius) + Math.min(shadowOffsetY, 0) + fillRect.y
		};
		if (!skipTransform) return this._transformedRect(rect, relativeTo);
		return rect;
	}
	drawScene(can, top, bufferCanvas) {
		const layer = this.getLayer();
		const context = (can || layer.getCanvas()).getContext(), cachedCanvas = this._getCanvasCache(), drawFunc = this.getSceneFunc(), hasShadow = this.hasShadow();
		let stage;
		const cachingSelf = top === this;
		if (!this.isVisible() && !cachingSelf) return this;
		if (cachedCanvas) {
			context.save();
			const m = this.getAbsoluteTransform(top).getMatrix();
			context.transform(m[0], m[1], m[2], m[3], m[4], m[5]);
			this._drawCachedSceneCanvas(context);
			context.restore();
			return this;
		}
		if (!drawFunc) return this;
		context.save();
		if (this._useBufferCanvas() && true) {
			stage = this.getStage();
			const bc = bufferCanvas || stage.bufferCanvas;
			const bufferContext = bc.getContext();
			if (bufferCanvas) {
				bufferContext.save();
				bufferContext.setTransform(1, 0, 0, 1, 0, 0);
				bufferContext.clearRect(0, 0, bc.width, bc.height);
				bufferContext.restore();
			} else bufferContext.clear();
			bufferContext.save();
			bufferContext._applyLineJoin(this);
			bufferContext._applyMiterLimit(this);
			const o = this.getAbsoluteTransform(top).getMatrix();
			bufferContext.transform(o[0], o[1], o[2], o[3], o[4], o[5]);
			drawFunc.call(this, bufferContext, this);
			bufferContext.restore();
			const ratio = bc.pixelRatio;
			if (hasShadow) context._applyShadow(this);
			if (!cachingSelf) {
				context._applyOpacity(this);
				context._applyGlobalCompositeOperation(this);
			}
			context.drawImage(bc._canvas, bc.x || 0, bc.y || 0, bc.width / ratio, bc.height / ratio);
		} else {
			context._applyLineJoin(this);
			context._applyMiterLimit(this);
			if (!cachingSelf) {
				const o = this.getAbsoluteTransform(top).getMatrix();
				context.transform(o[0], o[1], o[2], o[3], o[4], o[5]);
				context._applyOpacity(this);
				context._applyGlobalCompositeOperation(this);
			}
			if (hasShadow) context._applyShadow(this);
			drawFunc.call(this, context, this);
		}
		context.restore();
		return this;
	}
	drawHit(can, top, skipDragCheck = false) {
		if (!this.shouldDrawHit(top, skipDragCheck)) return this;
		const layer = this.getLayer(), canvas = can || layer.hitCanvas, context = canvas && canvas.getContext(), drawFunc = this.hitFunc() || this.sceneFunc(), cachedCanvas = this._getCanvasCache(), cachedHitCanvas = cachedCanvas && cachedCanvas.hit;
		if (!this.colorKey) Util.warn("Looks like your canvas has a destroyed shape in it. Do not reuse shape after you destroyed it. If you want to reuse shape you should call remove() instead of destroy()");
		if (cachedHitCanvas) {
			context.save();
			const m = this.getAbsoluteTransform(top).getMatrix();
			context.transform(m[0], m[1], m[2], m[3], m[4], m[5]);
			this._drawCachedHitCanvas(context);
			context.restore();
			return this;
		}
		if (!drawFunc) return this;
		context.save();
		context._applyLineJoin(this);
		context._applyMiterLimit(this);
		if (!(this === top)) {
			const o = this.getAbsoluteTransform(top).getMatrix();
			context.transform(o[0], o[1], o[2], o[3], o[4], o[5]);
		}
		drawFunc.call(this, context, this);
		context.restore();
		return this;
	}
	drawHitFromCache(alphaThreshold = 0) {
		const cachedCanvas = this._getCanvasCache(), sceneCanvas = this._getCachedSceneCanvas(), hitCanvas = cachedCanvas.hit, hitContext = hitCanvas.getContext(), hitWidth = hitCanvas.getWidth(), hitHeight = hitCanvas.getHeight();
		hitContext.clear();
		hitContext.drawImage(sceneCanvas._canvas, 0, 0, hitWidth, hitHeight);
		try {
			const hitImageData = hitContext.getImageData(0, 0, hitWidth, hitHeight);
			const hitData = hitImageData.data;
			const len = hitData.length;
			const rgbColorKey = Util._hexToRgb(this.colorKey);
			for (let i = 0; i < len; i += 4) if (hitData[i + 3] > alphaThreshold) {
				hitData[i] = rgbColorKey.r;
				hitData[i + 1] = rgbColorKey.g;
				hitData[i + 2] = rgbColorKey.b;
				hitData[i + 3] = 255;
			} else hitData[i + 3] = 0;
			hitContext.putImageData(hitImageData, 0, 0);
		} catch (e) {
			Util.error("Unable to draw hit graph from cached scene canvas. " + e.message);
		}
		return this;
	}
	hasPointerCapture(pointerId) {
		return hasPointerCapture(pointerId, this);
	}
	setPointerCapture(pointerId) {
		setPointerCapture(pointerId, this);
	}
	releaseCapture(pointerId) {
		releaseCapture(pointerId, this);
	}
};
Shape.prototype._fillFunc = _fillFunc$2;
Shape.prototype._strokeFunc = _strokeFunc$2;
Shape.prototype._fillFuncHit = _fillFuncHit;
Shape.prototype._strokeFuncHit = _strokeFuncHit;
Shape.prototype._centroid = false;
Shape.prototype.nodeType = "Shape";
_registerNode(Shape);
Shape.prototype.eventListeners = {};
Shape.prototype.on.call(Shape.prototype, "shadowColorChange.konva shadowBlurChange.konva shadowOffsetChange.konva shadowOpacityChange.konva shadowEnabledChange.konva", _clearHasShadowCache);
Shape.prototype.on.call(Shape.prototype, "shadowColorChange.konva shadowOpacityChange.konva shadowEnabledChange.konva", _clearGetShadowRGBACache);
Shape.prototype.on.call(Shape.prototype, "fillPriorityChange.konva fillPatternImageChange.konva fillPatternRepeatChange.konva fillPatternScaleXChange.konva fillPatternScaleYChange.konva fillPatternOffsetXChange.konva fillPatternOffsetYChange.konva fillPatternXChange.konva fillPatternYChange.konva fillPatternRotationChange.konva", _clearFillPatternCache);
Shape.prototype.on.call(Shape.prototype, "fillPriorityChange.konva fillLinearGradientColorStopsChange.konva fillLinearGradientStartPointXChange.konva fillLinearGradientStartPointYChange.konva fillLinearGradientEndPointXChange.konva fillLinearGradientEndPointYChange.konva", _clearLinearGradientCache);
Shape.prototype.on.call(Shape.prototype, "fillPriorityChange.konva fillRadialGradientColorStopsChange.konva fillRadialGradientStartPointXChange.konva fillRadialGradientStartPointYChange.konva fillRadialGradientEndPointXChange.konva fillRadialGradientEndPointYChange.konva fillRadialGradientStartRadiusChange.konva fillRadialGradientEndRadiusChange.konva", _clearRadialGradientCache);
Factory.addGetterSetter(Shape, "stroke", void 0, getStringOrGradientValidator());
Factory.addGetterSetter(Shape, "strokeWidth", 2, getNumberValidator());
Factory.addGetterSetter(Shape, "fillAfterStrokeEnabled", false);
Factory.addGetterSetter(Shape, "hitStrokeWidth", "auto", getNumberOrAutoValidator());
Factory.addGetterSetter(Shape, "strokeHitEnabled", true, getBooleanValidator());
Factory.addGetterSetter(Shape, "perfectDrawEnabled", true, getBooleanValidator());
Factory.addGetterSetter(Shape, "shadowForStrokeEnabled", true, getBooleanValidator());
Factory.addGetterSetter(Shape, "lineJoin");
Factory.addGetterSetter(Shape, "lineCap");
Factory.addGetterSetter(Shape, "miterLimit");
Factory.addGetterSetter(Shape, "sceneFunc");
Factory.addGetterSetter(Shape, "hitFunc");
Factory.addGetterSetter(Shape, "dash");
Factory.addGetterSetter(Shape, "dashOffset", 0, getNumberValidator());
Factory.addGetterSetter(Shape, "shadowColor", void 0, getStringValidator());
Factory.addGetterSetter(Shape, "shadowBlur", 0, getNumberValidator());
Factory.addGetterSetter(Shape, "shadowOpacity", 1, getNumberValidator());
Factory.addComponentsGetterSetter(Shape, "shadowOffset", ["x", "y"]);
Factory.addGetterSetter(Shape, "shadowOffsetX", 0, getNumberValidator());
Factory.addGetterSetter(Shape, "shadowOffsetY", 0, getNumberValidator());
Factory.addGetterSetter(Shape, "fillPatternImage");
Factory.addGetterSetter(Shape, "fill", void 0, getStringOrGradientValidator());
Factory.addGetterSetter(Shape, "fillPatternX", 0, getNumberValidator());
Factory.addGetterSetter(Shape, "fillPatternY", 0, getNumberValidator());
Factory.addGetterSetter(Shape, "fillLinearGradientColorStops");
Factory.addGetterSetter(Shape, "strokeLinearGradientColorStops");
Factory.addGetterSetter(Shape, "fillRadialGradientStartRadius", 0);
Factory.addGetterSetter(Shape, "fillRadialGradientEndRadius", 0);
Factory.addGetterSetter(Shape, "fillRadialGradientColorStops");
Factory.addGetterSetter(Shape, "fillPatternRepeat", "repeat");
Factory.addGetterSetter(Shape, "fillEnabled", true);
Factory.addGetterSetter(Shape, "strokeEnabled", true);
Factory.addGetterSetter(Shape, "shadowEnabled", true);
Factory.addGetterSetter(Shape, "dashEnabled", true);
Factory.addGetterSetter(Shape, "strokeScaleEnabled", true);
Factory.addGetterSetter(Shape, "fillPriority", "color");
Factory.addComponentsGetterSetter(Shape, "fillPatternOffset", ["x", "y"]);
Factory.addGetterSetter(Shape, "fillPatternOffsetX", 0, getNumberValidator());
Factory.addGetterSetter(Shape, "fillPatternOffsetY", 0, getNumberValidator());
Factory.addComponentsGetterSetter(Shape, "fillPatternScale", ["x", "y"]);
Factory.addGetterSetter(Shape, "fillPatternScaleX", 1, getNumberValidator());
Factory.addGetterSetter(Shape, "fillPatternScaleY", 1, getNumberValidator());
Factory.addComponentsGetterSetter(Shape, "fillLinearGradientStartPoint", ["x", "y"]);
Factory.addComponentsGetterSetter(Shape, "strokeLinearGradientStartPoint", ["x", "y"]);
Factory.addGetterSetter(Shape, "fillLinearGradientStartPointX", 0);
Factory.addGetterSetter(Shape, "strokeLinearGradientStartPointX", 0);
Factory.addGetterSetter(Shape, "fillLinearGradientStartPointY", 0);
Factory.addGetterSetter(Shape, "strokeLinearGradientStartPointY", 0);
Factory.addComponentsGetterSetter(Shape, "fillLinearGradientEndPoint", ["x", "y"]);
Factory.addComponentsGetterSetter(Shape, "strokeLinearGradientEndPoint", ["x", "y"]);
Factory.addGetterSetter(Shape, "fillLinearGradientEndPointX", 0);
Factory.addGetterSetter(Shape, "strokeLinearGradientEndPointX", 0);
Factory.addGetterSetter(Shape, "fillLinearGradientEndPointY", 0);
Factory.addGetterSetter(Shape, "strokeLinearGradientEndPointY", 0);
Factory.addComponentsGetterSetter(Shape, "fillRadialGradientStartPoint", ["x", "y"]);
Factory.addGetterSetter(Shape, "fillRadialGradientStartPointX", 0);
Factory.addGetterSetter(Shape, "fillRadialGradientStartPointY", 0);
Factory.addComponentsGetterSetter(Shape, "fillRadialGradientEndPoint", ["x", "y"]);
Factory.addGetterSetter(Shape, "fillRadialGradientEndPointX", 0);
Factory.addGetterSetter(Shape, "fillRadialGradientEndPointY", 0);
Factory.addGetterSetter(Shape, "fillPatternRotation", 0);
Factory.addGetterSetter(Shape, "fillRule", void 0, getStringValidator());
Factory.backCompat(Shape, {
	dashArray: "dash",
	getDashArray: "getDash",
	setDashArray: "getDash",
	drawFunc: "sceneFunc",
	getDrawFunc: "getSceneFunc",
	setDrawFunc: "setSceneFunc",
	drawHitFunc: "hitFunc",
	getDrawHitFunc: "getHitFunc",
	setDrawHitFunc: "setHitFunc"
});
var BEFORE_DRAW = "beforeDraw", DRAW = "draw", INTERSECTION_OFFSETS = [
	{
		x: 0,
		y: 0
	},
	{
		x: -1,
		y: -1
	},
	{
		x: 1,
		y: -1
	},
	{
		x: 1,
		y: 1
	},
	{
		x: -1,
		y: 1
	}
], INTERSECTION_OFFSETS_LEN = INTERSECTION_OFFSETS.length;
var Layer = class extends Container {
	constructor(config) {
		super(config);
		this.canvas = new SceneCanvas();
		this.hitCanvas = new HitCanvas({ pixelRatio: 1 });
		this._waitingForDraw = false;
		this.on("visibleChange.konva", this._checkVisibility);
		this._checkVisibility();
		this.on("imageSmoothingEnabledChange.konva", this._setSmoothEnabled);
		this._setSmoothEnabled();
	}
	createPNGStream() {
		return this.canvas._canvas.createPNGStream();
	}
	getCanvas() {
		return this.canvas;
	}
	getNativeCanvasElement() {
		return this.canvas._canvas;
	}
	getHitCanvas() {
		return this.hitCanvas;
	}
	getContext() {
		return this.getCanvas().getContext();
	}
	clear(bounds) {
		this.getContext().clear(bounds);
		this.getHitCanvas().getContext().clear(bounds);
		return this;
	}
	setZIndex(index) {
		super.setZIndex(index);
		const stage = this.getStage();
		if (stage && stage.content) {
			stage.content.removeChild(this.getNativeCanvasElement());
			if (index < stage.children.length - 1) stage.content.insertBefore(this.getNativeCanvasElement(), stage.children[index + 1].getCanvas()._canvas);
			else stage.content.appendChild(this.getNativeCanvasElement());
		}
		return this;
	}
	moveToTop() {
		Node.prototype.moveToTop.call(this);
		const stage = this.getStage();
		if (stage && stage.content) {
			stage.content.removeChild(this.getNativeCanvasElement());
			stage.content.appendChild(this.getNativeCanvasElement());
		}
		return true;
	}
	moveUp() {
		if (!Node.prototype.moveUp.call(this)) return false;
		const stage = this.getStage();
		if (!stage || !stage.content) return false;
		stage.content.removeChild(this.getNativeCanvasElement());
		if (this.index < stage.children.length - 1) stage.content.insertBefore(this.getNativeCanvasElement(), stage.children[this.index + 1].getCanvas()._canvas);
		else stage.content.appendChild(this.getNativeCanvasElement());
		return true;
	}
	moveDown() {
		if (Node.prototype.moveDown.call(this)) {
			const stage = this.getStage();
			if (stage) {
				const children = stage.children;
				if (stage.content) {
					stage.content.removeChild(this.getNativeCanvasElement());
					stage.content.insertBefore(this.getNativeCanvasElement(), children[this.index + 1].getCanvas()._canvas);
				}
			}
			return true;
		}
		return false;
	}
	moveToBottom() {
		if (Node.prototype.moveToBottom.call(this)) {
			const stage = this.getStage();
			if (stage) {
				const children = stage.children;
				if (stage.content) {
					stage.content.removeChild(this.getNativeCanvasElement());
					stage.content.insertBefore(this.getNativeCanvasElement(), children[1].getCanvas()._canvas);
				}
			}
			return true;
		}
		return false;
	}
	getLayer() {
		return this;
	}
	remove() {
		const _canvas = this.getNativeCanvasElement();
		Node.prototype.remove.call(this);
		if (_canvas && _canvas.parentNode && Util._isInDocument(_canvas)) _canvas.parentNode.removeChild(_canvas);
		return this;
	}
	getStage() {
		return this.parent;
	}
	setSize({ width, height }) {
		this.canvas.setSize(width, height);
		this.hitCanvas.setSize(width, height);
		this._setSmoothEnabled();
		return this;
	}
	_validateAdd(child) {
		const type = child.getType();
		if (type !== "Group" && type !== "Shape") Util.throw("You may only add groups and shapes to a layer.");
	}
	_toKonvaCanvas(config) {
		config = { ...config };
		config.width = config.width || this.getWidth();
		config.height = config.height || this.getHeight();
		config.x = config.x !== void 0 ? config.x : this.x();
		config.y = config.y !== void 0 ? config.y : this.y();
		return Node.prototype._toKonvaCanvas.call(this, config);
	}
	_checkVisibility() {
		if (this.visible()) this.canvas._canvas.style.display = "block";
		else this.canvas._canvas.style.display = "none";
	}
	_setSmoothEnabled() {
		this.getContext()._context.imageSmoothingEnabled = this.imageSmoothingEnabled();
	}
	getWidth() {
		if (this.parent) return this.parent.width();
	}
	setWidth() {
		Util.warn("Can not change width of layer. Use \"stage.width(value)\" function instead.");
	}
	getHeight() {
		if (this.parent) return this.parent.height();
	}
	setHeight() {
		Util.warn("Can not change height of layer. Use \"stage.height(value)\" function instead.");
	}
	batchDraw() {
		if (!this._waitingForDraw) {
			this._waitingForDraw = true;
			Util.requestAnimFrame(() => {
				this.draw();
				this._waitingForDraw = false;
			});
		}
		return this;
	}
	getIntersection(pos) {
		if (!this.isListening() || !this.isVisible()) return null;
		let spiralSearchDistance = 1;
		let continueSearch = false;
		while (true) {
			for (let i = 0; i < INTERSECTION_OFFSETS_LEN; i++) {
				const intersectionOffset = INTERSECTION_OFFSETS[i];
				const obj = this._getIntersection({
					x: pos.x + intersectionOffset.x * spiralSearchDistance,
					y: pos.y + intersectionOffset.y * spiralSearchDistance
				});
				const shape = obj.shape;
				if (shape) return shape;
				continueSearch = !!obj.antialiased;
				if (!obj.antialiased) break;
			}
			if (continueSearch) spiralSearchDistance += 1;
			else return null;
		}
	}
	_getIntersection(pos) {
		const ratio = this.hitCanvas.pixelRatio;
		const p = this.hitCanvas.context.getImageData(Math.round(pos.x * ratio), Math.round(pos.y * ratio), 1, 1).data;
		const p3 = p[3];
		if (p3 === 255) {
			const shape = shapes[Util.getHitColorKey(p[0], p[1], p[2])];
			if (shape) return { shape };
			return { antialiased: true };
		} else if (p3 > 0) return { antialiased: true };
		return {};
	}
	drawScene(can, top, bufferCanvas) {
		const layer = this.getLayer(), canvas = can || layer && layer.getCanvas();
		this._fire(BEFORE_DRAW, { node: this });
		if (this.clearBeforeDraw()) canvas.getContext().clear();
		Container.prototype.drawScene.call(this, canvas, top, bufferCanvas);
		this._fire(DRAW, { node: this });
		return this;
	}
	drawHit(can, top) {
		const layer = this.getLayer(), canvas = can || layer && layer.hitCanvas;
		if (layer && layer.clearBeforeDraw()) layer.getHitCanvas().getContext().clear();
		Container.prototype.drawHit.call(this, canvas, top);
		return this;
	}
	enableHitGraph() {
		this.hitGraphEnabled(true);
		return this;
	}
	disableHitGraph() {
		this.hitGraphEnabled(false);
		return this;
	}
	setHitGraphEnabled(val) {
		Util.warn("hitGraphEnabled method is deprecated. Please use layer.listening() instead.");
		this.listening(val);
	}
	getHitGraphEnabled(val) {
		Util.warn("hitGraphEnabled method is deprecated. Please use layer.listening() instead.");
		return this.listening();
	}
	toggleHitCanvas() {
		if (!this.parent || !this.parent["content"]) return;
		const parent = this.parent;
		if (!!this.hitCanvas._canvas.parentNode) parent.content.removeChild(this.hitCanvas._canvas);
		else parent.content.appendChild(this.hitCanvas._canvas);
	}
	destroy() {
		Util.releaseCanvas(this.getNativeCanvasElement(), this.getHitCanvas()._canvas);
		return super.destroy();
	}
};
Layer.prototype.nodeType = "Layer";
_registerNode(Layer);
Factory.addGetterSetter(Layer, "imageSmoothingEnabled", true);
Factory.addGetterSetter(Layer, "clearBeforeDraw", true);
Factory.addGetterSetter(Layer, "hitGraphEnabled", true, getBooleanValidator());
var FastLayer = class extends Layer {
	constructor(attrs) {
		super(attrs);
		this.listening(false);
		Util.warn("Konva.Fast layer is deprecated. Please use \"new Konva.Layer({ listening: false })\" instead.");
	}
};
FastLayer.prototype.nodeType = "FastLayer";
_registerNode(FastLayer);
var Group = class extends Container {
	_validateAdd(child) {
		const type = child.getType();
		if (type !== "Group" && type !== "Shape") Util.throw("You may only add groups and shapes to groups.");
	}
};
Group.prototype.nodeType = "Group";
_registerNode(Group);
var now = (function() {
	if (glob.performance && glob.performance.now) return function() {
		return glob.performance.now();
	};
	return function() {
		return (/* @__PURE__ */ new Date()).getTime();
	};
})();
var Animation = class Animation {
	constructor(func, layers) {
		this.id = Animation.animIdCounter++;
		this.frame = {
			time: 0,
			timeDiff: 0,
			lastTime: now(),
			frameRate: 0
		};
		this.func = func;
		this.setLayers(layers);
	}
	setLayers(layers) {
		let lays = [];
		if (layers) lays = Array.isArray(layers) ? layers : [layers];
		this.layers = lays;
		return this;
	}
	getLayers() {
		return this.layers;
	}
	addLayer(layer) {
		const layers = this.layers;
		const len = layers.length;
		for (let n = 0; n < len; n++) if (layers[n]._id === layer._id) return false;
		this.layers.push(layer);
		return true;
	}
	isRunning() {
		const animations = Animation.animations;
		const len = animations.length;
		for (let n = 0; n < len; n++) if (animations[n].id === this.id) return true;
		return false;
	}
	start() {
		this.stop();
		this.frame.timeDiff = 0;
		this.frame.lastTime = now();
		Animation._addAnimation(this);
		return this;
	}
	stop() {
		Animation._removeAnimation(this);
		return this;
	}
	_updateFrameObject(time) {
		this.frame.timeDiff = time - this.frame.lastTime;
		this.frame.lastTime = time;
		this.frame.time += this.frame.timeDiff;
		this.frame.frameRate = 1e3 / this.frame.timeDiff;
	}
	static _addAnimation(anim) {
		this.animations.push(anim);
		this._handleAnimation();
	}
	static _removeAnimation(anim) {
		const id = anim.id;
		const animations = this.animations;
		const len = animations.length;
		for (let n = 0; n < len; n++) if (animations[n].id === id) {
			this.animations.splice(n, 1);
			break;
		}
	}
	static _runFrames() {
		const layerHash = {};
		const animations = this.animations;
		for (let n = 0; n < animations.length; n++) {
			const anim = animations[n];
			const layers = anim.layers;
			const func = anim.func;
			anim._updateFrameObject(now());
			const layersLen = layers.length;
			let needRedraw;
			if (func) needRedraw = func.call(anim, anim.frame) !== false;
			else needRedraw = true;
			if (!needRedraw) continue;
			for (let i = 0; i < layersLen; i++) {
				const layer = layers[i];
				if (layer._id !== void 0) layerHash[layer._id] = layer;
			}
		}
		for (const key in layerHash) {
			if (!layerHash.hasOwnProperty(key)) continue;
			layerHash[key].batchDraw();
		}
	}
	static _animationLoop() {
		const Anim = Animation;
		if (Anim.animations.length) {
			Anim._runFrames();
			Util.requestAnimFrame(Anim._animationLoop);
		} else Anim.animRunning = false;
	}
	static _handleAnimation() {
		if (!this.animRunning) {
			this.animRunning = true;
			Util.requestAnimFrame(this._animationLoop);
		}
	}
};
Animation.animations = [];
Animation.animIdCounter = 0;
Animation.animRunning = false;
var blacklist = {
	node: 1,
	duration: 1,
	easing: 1,
	onFinish: 1,
	yoyo: 1
}, PAUSED = 1, PLAYING = 2, REVERSING = 3, colorAttrs = [
	"fill",
	"stroke",
	"shadowColor"
];
var idCounter = 0;
var TweenEngine = class {
	constructor(prop, propFunc, func, begin, finish, duration, yoyo) {
		this.prop = prop;
		this.propFunc = propFunc;
		this.begin = begin;
		this._pos = begin;
		this.duration = duration;
		this._change = 0;
		this.prevPos = 0;
		this.yoyo = yoyo;
		this._time = 0;
		this._position = 0;
		this._startTime = 0;
		this._finish = 0;
		this.func = func;
		this._change = finish - this.begin;
		this.pause();
	}
	fire(str) {
		const handler = this[str];
		if (handler) handler();
	}
	setTime(t) {
		if (t > this.duration) if (this.yoyo) {
			this._time = this.duration;
			this.reverse();
		} else this.finish();
		else if (t < 0) if (this.yoyo) {
			this._time = 0;
			this.play();
		} else this.reset();
		else {
			this._time = t;
			this.update();
		}
	}
	getTime() {
		return this._time;
	}
	setPosition(p) {
		this.prevPos = this._pos;
		this.propFunc(p);
		this._pos = p;
	}
	getPosition(t) {
		if (t === void 0) t = this._time;
		return this.func(t, this.begin, this._change, this.duration);
	}
	play() {
		this.state = PLAYING;
		this._startTime = this.getTimer() - this._time;
		this.onEnterFrame();
		this.fire("onPlay");
	}
	reverse() {
		this.state = REVERSING;
		this._time = this.duration - this._time;
		this._startTime = this.getTimer() - this._time;
		this.onEnterFrame();
		this.fire("onReverse");
	}
	seek(t) {
		this.pause();
		this._time = t;
		this.update();
		this.fire("onSeek");
	}
	reset() {
		this.pause();
		this._time = 0;
		this.update();
		this.fire("onReset");
	}
	finish() {
		this.pause();
		this._time = this.duration;
		this.update();
		this.fire("onFinish");
	}
	update() {
		this.setPosition(this.getPosition(this._time));
		this.fire("onUpdate");
	}
	onEnterFrame() {
		const t = this.getTimer() - this._startTime;
		if (this.state === PLAYING) this.setTime(t);
		else if (this.state === REVERSING) this.setTime(this.duration - t);
	}
	pause() {
		this.state = PAUSED;
		this.fire("onPause");
	}
	getTimer() {
		return (/* @__PURE__ */ new Date()).getTime();
	}
};
var Tween = class Tween {
	constructor(config) {
		const that = this, node = config.node, nodeId = node._id, easing = config.easing || Easings.Linear, yoyo = !!config.yoyo;
		let duration, key;
		if (typeof config.duration === "undefined") duration = .3;
		else if (config.duration === 0) duration = .001;
		else duration = config.duration;
		this.node = node;
		this._id = idCounter++;
		const layers = node.getLayer() || (node instanceof Konva$2["Stage"] ? node.getLayers() : null);
		if (!layers) Util.error("Tween constructor have `node` that is not in a layer. Please add node into layer first.");
		this.anim = new Animation(function() {
			that.tween.onEnterFrame();
		}, layers);
		this.tween = new TweenEngine(key, function(i) {
			that._tweenFunc(i);
		}, easing, 0, 1, duration * 1e3, yoyo);
		this._addListeners();
		if (!Tween.attrs[nodeId]) Tween.attrs[nodeId] = {};
		if (!Tween.attrs[nodeId][this._id]) Tween.attrs[nodeId][this._id] = {};
		if (!Tween.tweens[nodeId]) Tween.tweens[nodeId] = {};
		for (key in config) if (blacklist[key] === void 0) this._addAttr(key, config[key]);
		this.reset();
		this.onFinish = config.onFinish;
		this.onReset = config.onReset;
		this.onUpdate = config.onUpdate;
	}
	_addAttr(key, end) {
		const node = this.node, nodeId = node._id;
		let diff, len, trueEnd, trueStart, endRGBA;
		const tweenId = Tween.tweens[nodeId][key];
		if (tweenId) delete Tween.attrs[nodeId][tweenId][key];
		let start = node.getAttr(key);
		if (Util._isArray(end)) {
			diff = [];
			len = Math.max(end.length, start.length);
			if (key === "points" && end.length !== start.length) if (end.length > start.length) {
				trueStart = start;
				start = Util._prepareArrayForTween(start, end, node.closed());
			} else {
				trueEnd = end;
				end = Util._prepareArrayForTween(end, start, node.closed());
			}
			if (key.indexOf("fill") === 0) for (let n = 0; n < len; n++) if (n % 2 === 0) diff.push(end[n] - start[n]);
			else {
				const startRGBA = Util.colorToRGBA(start[n]);
				endRGBA = Util.colorToRGBA(end[n]);
				start[n] = startRGBA;
				diff.push({
					r: endRGBA.r - startRGBA.r,
					g: endRGBA.g - startRGBA.g,
					b: endRGBA.b - startRGBA.b,
					a: endRGBA.a - startRGBA.a
				});
			}
			else for (let n = 0; n < len; n++) diff.push(end[n] - start[n]);
		} else if (colorAttrs.indexOf(key) !== -1) {
			start = Util.colorToRGBA(start);
			endRGBA = Util.colorToRGBA(end);
			diff = {
				r: endRGBA.r - start.r,
				g: endRGBA.g - start.g,
				b: endRGBA.b - start.b,
				a: endRGBA.a - start.a
			};
		} else diff = end - start;
		Tween.attrs[nodeId][this._id][key] = {
			start,
			diff,
			end,
			trueEnd,
			trueStart
		};
		Tween.tweens[nodeId][key] = this._id;
	}
	_tweenFunc(i) {
		const node = this.node, attrs = Tween.attrs[node._id][this._id];
		let key, attr, start, diff, newVal, n, len, end;
		for (key in attrs) {
			attr = attrs[key];
			start = attr.start;
			diff = attr.diff;
			end = attr.end;
			if (Util._isArray(start)) {
				newVal = [];
				len = Math.max(start.length, end.length);
				if (key.indexOf("fill") === 0) for (n = 0; n < len; n++) if (n % 2 === 0) newVal.push((start[n] || 0) + diff[n] * i);
				else newVal.push("rgba(" + Math.round(start[n].r + diff[n].r * i) + "," + Math.round(start[n].g + diff[n].g * i) + "," + Math.round(start[n].b + diff[n].b * i) + "," + (start[n].a + diff[n].a * i) + ")");
				else for (n = 0; n < len; n++) newVal.push((start[n] || 0) + diff[n] * i);
			} else if (colorAttrs.indexOf(key) !== -1) newVal = "rgba(" + Math.round(start.r + diff.r * i) + "," + Math.round(start.g + diff.g * i) + "," + Math.round(start.b + diff.b * i) + "," + (start.a + diff.a * i) + ")";
			else newVal = start + diff * i;
			node.setAttr(key, newVal);
		}
	}
	_addListeners() {
		this.tween.onPlay = () => {
			this.anim.start();
		};
		this.tween.onReverse = () => {
			this.anim.start();
		};
		this.tween.onPause = () => {
			this.anim.stop();
		};
		this.tween.onFinish = () => {
			const node = this.node;
			const attrs = Tween.attrs[node._id][this._id];
			if (attrs.points && attrs.points.trueEnd) node.setAttr("points", attrs.points.trueEnd);
			if (this.onFinish) this.onFinish.call(this);
		};
		this.tween.onReset = () => {
			const node = this.node;
			const attrs = Tween.attrs[node._id][this._id];
			if (attrs.points && attrs.points.trueStart) node.points(attrs.points.trueStart);
			if (this.onReset) this.onReset();
		};
		this.tween.onUpdate = () => {
			if (this.onUpdate) this.onUpdate.call(this);
		};
	}
	play() {
		this.tween.play();
		return this;
	}
	reverse() {
		this.tween.reverse();
		return this;
	}
	reset() {
		this.tween.reset();
		return this;
	}
	seek(t) {
		this.tween.seek(t * 1e3);
		return this;
	}
	pause() {
		this.tween.pause();
		return this;
	}
	finish() {
		this.tween.finish();
		return this;
	}
	destroy() {
		const nodeId = this.node._id, thisId = this._id, attrs = Tween.tweens[nodeId];
		this.pause();
		if (this.anim) this.anim.stop();
		for (const key in attrs) delete Tween.tweens[nodeId][key];
		delete Tween.attrs[nodeId][thisId];
		if (Tween.tweens[nodeId]) {
			if (Object.keys(Tween.tweens[nodeId]).length === 0) delete Tween.tweens[nodeId];
			if (Object.keys(Tween.attrs[nodeId]).length === 0) delete Tween.attrs[nodeId];
		}
	}
};
Tween.attrs = {};
Tween.tweens = {};
Node.prototype.to = function(params) {
	const onFinish = params.onFinish;
	params.node = this;
	params.onFinish = function() {
		this.destroy();
		if (onFinish) onFinish();
	};
	new Tween(params).play();
};
const Easings = {
	BackEaseIn(t, b, c, d) {
		const s = 1.70158;
		return c * (t /= d) * t * ((s + 1) * t - s) + b;
	},
	BackEaseOut(t, b, c, d) {
		const s = 1.70158;
		return c * ((t = t / d - 1) * t * ((s + 1) * t + s) + 1) + b;
	},
	BackEaseInOut(t, b, c, d) {
		let s = 1.70158;
		if ((t /= d / 2) < 1) return c / 2 * (t * t * (((s *= 1.525) + 1) * t - s)) + b;
		return c / 2 * ((t -= 2) * t * (((s *= 1.525) + 1) * t + s) + 2) + b;
	},
	ElasticEaseIn(t, b, c, d, a, p) {
		let s = 0;
		if (t === 0) return b;
		if ((t /= d) === 1) return b + c;
		if (!p) p = d * .3;
		if (!a || a < Math.abs(c)) {
			a = c;
			s = p / 4;
		} else s = p / (2 * Math.PI) * Math.asin(c / a);
		return -(a * Math.pow(2, 10 * (t -= 1)) * Math.sin((t * d - s) * (2 * Math.PI) / p)) + b;
	},
	ElasticEaseOut(t, b, c, d, a, p) {
		let s = 0;
		if (t === 0) return b;
		if ((t /= d) === 1) return b + c;
		if (!p) p = d * .3;
		if (!a || a < Math.abs(c)) {
			a = c;
			s = p / 4;
		} else s = p / (2 * Math.PI) * Math.asin(c / a);
		return a * Math.pow(2, -10 * t) * Math.sin((t * d - s) * (2 * Math.PI) / p) + c + b;
	},
	ElasticEaseInOut(t, b, c, d, a, p) {
		let s = 0;
		if (t === 0) return b;
		if ((t /= d / 2) === 2) return b + c;
		if (!p) p = d * (.3 * 1.5);
		if (!a || a < Math.abs(c)) {
			a = c;
			s = p / 4;
		} else s = p / (2 * Math.PI) * Math.asin(c / a);
		if (t < 1) return -.5 * (a * Math.pow(2, 10 * (t -= 1)) * Math.sin((t * d - s) * (2 * Math.PI) / p)) + b;
		return a * Math.pow(2, -10 * (t -= 1)) * Math.sin((t * d - s) * (2 * Math.PI) / p) * .5 + c + b;
	},
	BounceEaseOut(t, b, c, d) {
		if ((t /= d) < 1 / 2.75) return c * (7.5625 * t * t) + b;
		else if (t < 2 / 2.75) return c * (7.5625 * (t -= 1.5 / 2.75) * t + .75) + b;
		else if (t < 2.5 / 2.75) return c * (7.5625 * (t -= 2.25 / 2.75) * t + .9375) + b;
		else return c * (7.5625 * (t -= 2.625 / 2.75) * t + .984375) + b;
	},
	BounceEaseIn(t, b, c, d) {
		return c - Easings.BounceEaseOut(d - t, 0, c, d) + b;
	},
	BounceEaseInOut(t, b, c, d) {
		if (t < d / 2) return Easings.BounceEaseIn(t * 2, 0, c, d) * .5 + b;
		else return Easings.BounceEaseOut(t * 2 - d, 0, c, d) * .5 + c * .5 + b;
	},
	EaseIn(t, b, c, d) {
		return c * (t /= d) * t + b;
	},
	EaseOut(t, b, c, d) {
		return -c * (t /= d) * (t - 2) + b;
	},
	EaseInOut(t, b, c, d) {
		if ((t /= d / 2) < 1) return c / 2 * t * t + b;
		return -c / 2 * (--t * (t - 2) - 1) + b;
	},
	StrongEaseIn(t, b, c, d) {
		return c * (t /= d) * t * t * t * t + b;
	},
	StrongEaseOut(t, b, c, d) {
		return c * ((t = t / d - 1) * t * t * t * t + 1) + b;
	},
	StrongEaseInOut(t, b, c, d) {
		if ((t /= d / 2) < 1) return c / 2 * t * t * t * t * t + b;
		return c / 2 * ((t -= 2) * t * t * t * t + 2) + b;
	},
	Linear(t, b, c, d) {
		return c * t / d + b;
	}
};
const Konva$1 = Util._assign(Konva$2, {
	Util,
	Transform,
	Node,
	Container,
	Stage,
	stages,
	Layer,
	FastLayer,
	Group,
	DD,
	Shape,
	shapes,
	Animation,
	Tween,
	Easings,
	Context,
	Canvas
});
var Arc = class extends Shape {
	_sceneFunc(context) {
		const angle = Konva$2.getAngle(this.angle()), clockwise = this.clockwise();
		context.beginPath();
		context.arc(0, 0, this.outerRadius(), 0, angle, clockwise);
		context.arc(0, 0, this.innerRadius(), angle, 0, !clockwise);
		context.closePath();
		context.fillStrokeShape(this);
	}
	getWidth() {
		return this.outerRadius() * 2;
	}
	getHeight() {
		return this.outerRadius() * 2;
	}
	setWidth(width) {
		this.outerRadius(width / 2);
	}
	setHeight(height) {
		this.outerRadius(height / 2);
	}
	getSelfRect() {
		const innerRadius = this.innerRadius();
		const outerRadius = this.outerRadius();
		const clockwise = this.clockwise();
		const angle = Konva$2.getAngle(clockwise ? 360 - this.angle() : this.angle());
		const boundLeftRatio = Math.cos(Math.min(angle, Math.PI));
		const boundRightRatio = 1;
		const boundTopRatio = Math.sin(Math.min(Math.max(Math.PI, angle), 3 * Math.PI / 2));
		const boundBottomRatio = Math.sin(Math.min(angle, Math.PI / 2));
		const boundLeft = boundLeftRatio * (boundLeftRatio > 0 ? innerRadius : outerRadius);
		const boundRight = boundRightRatio * (boundRightRatio > 0 ? outerRadius : innerRadius);
		const boundTop = boundTopRatio * (boundTopRatio > 0 ? innerRadius : outerRadius);
		const boundBottom = boundBottomRatio * (boundBottomRatio > 0 ? outerRadius : innerRadius);
		return {
			x: boundLeft,
			y: clockwise ? -1 * boundBottom : boundTop,
			width: boundRight - boundLeft,
			height: boundBottom - boundTop
		};
	}
};
Arc.prototype._centroid = true;
Arc.prototype.className = "Arc";
Arc.prototype._attrsAffectingSize = [
	"innerRadius",
	"outerRadius",
	"angle",
	"clockwise"
];
_registerNode(Arc);
Factory.addGetterSetter(Arc, "innerRadius", 0, getNumberValidator());
Factory.addGetterSetter(Arc, "outerRadius", 0, getNumberValidator());
Factory.addGetterSetter(Arc, "angle", 0, getNumberValidator());
Factory.addGetterSetter(Arc, "clockwise", false, getBooleanValidator());
function getControlPoints(x0, y0, x1, y1, x2, y2, t) {
	const d01 = Math.sqrt(Math.pow(x1 - x0, 2) + Math.pow(y1 - y0, 2)), d12 = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2)), fa = t * d01 / (d01 + d12), fb = t * d12 / (d01 + d12);
	return [
		x1 - fa * (x2 - x0),
		y1 - fa * (y2 - y0),
		x1 + fb * (x2 - x0),
		y1 + fb * (y2 - y0)
	];
}
function expandPoints(p, tension) {
	const len = p.length, allPoints = [];
	for (let n = 2; n < len - 2; n += 2) {
		const cp = getControlPoints(p[n - 2], p[n - 1], p[n], p[n + 1], p[n + 2], p[n + 3], tension);
		if (isNaN(cp[0])) continue;
		allPoints.push(cp[0]);
		allPoints.push(cp[1]);
		allPoints.push(p[n]);
		allPoints.push(p[n + 1]);
		allPoints.push(cp[2]);
		allPoints.push(cp[3]);
	}
	return allPoints;
}
function getBezierExtremaPoints(points) {
	const axisPoints = [[
		points[0],
		points[2],
		points[4],
		points[6]
	], [
		points[1],
		points[3],
		points[5],
		points[7]
	]];
	const extremaTs = [];
	for (const axis of axisPoints) {
		const a = -3 * axis[0] + 9 * axis[1] - 9 * axis[2] + 3 * axis[3];
		if (a !== 0) {
			const b = 6 * axis[0] - 12 * axis[1] + 6 * axis[2];
			const c = -3 * axis[0] + 3 * axis[1];
			const discriminant = b * b - 4 * a * c;
			if (discriminant >= 0) {
				const d = Math.sqrt(discriminant);
				extremaTs.push((-b + d) / (2 * a));
				extremaTs.push((-b - d) / (2 * a));
			}
		}
	}
	return extremaTs.filter((t) => t > 0 && t < 1).flatMap((t) => axisPoints.map((axis) => {
		const mt = 1 - t;
		return mt * mt * mt * axis[0] + 3 * mt * mt * t * axis[1] + 3 * mt * t * t * axis[2] + t * t * t * axis[3];
	}));
}
var Line = class extends Shape {
	constructor(config) {
		super(config);
		this.on("pointsChange.konva tensionChange.konva closedChange.konva bezierChange.konva", function() {
			this._clearCache("tensionPoints");
		});
	}
	_sceneFunc(context) {
		const points = this.points(), length$1 = points.length, tension = this.tension(), closed = this.closed(), bezier = this.bezier();
		if (!length$1) return;
		let n = 0;
		context.beginPath();
		context.moveTo(points[0], points[1]);
		if (tension !== 0 && length$1 > 4) {
			const tp = this.getTensionPoints();
			const len = tp.length;
			n = closed ? 0 : 4;
			if (!closed) context.quadraticCurveTo(tp[0], tp[1], tp[2], tp[3]);
			while (n < len - 2) context.bezierCurveTo(tp[n++], tp[n++], tp[n++], tp[n++], tp[n++], tp[n++]);
			if (!closed) context.quadraticCurveTo(tp[len - 2], tp[len - 1], points[length$1 - 2], points[length$1 - 1]);
		} else if (bezier) {
			n = 2;
			while (n < length$1) context.bezierCurveTo(points[n++], points[n++], points[n++], points[n++], points[n++], points[n++]);
		} else for (n = 2; n < length$1; n += 2) context.lineTo(points[n], points[n + 1]);
		if (closed) {
			context.closePath();
			context.fillStrokeShape(this);
		} else context.strokeShape(this);
	}
	getTensionPoints() {
		return this._getCache("tensionPoints", this._getTensionPoints);
	}
	_getTensionPoints() {
		if (this.closed()) return this._getTensionPointsClosed();
		else return expandPoints(this.points(), this.tension());
	}
	_getTensionPointsClosed() {
		const p = this.points(), len = p.length, tension = this.tension(), firstControlPoints = getControlPoints(p[len - 2], p[len - 1], p[0], p[1], p[2], p[3], tension), lastControlPoints = getControlPoints(p[len - 4], p[len - 3], p[len - 2], p[len - 1], p[0], p[1], tension), middle = expandPoints(p, tension);
		return [firstControlPoints[2], firstControlPoints[3]].concat(middle).concat([
			lastControlPoints[0],
			lastControlPoints[1],
			p[len - 2],
			p[len - 1],
			lastControlPoints[2],
			lastControlPoints[3],
			firstControlPoints[0],
			firstControlPoints[1],
			p[0],
			p[1]
		]);
	}
	getWidth() {
		return this.getSelfRect().width;
	}
	getHeight() {
		return this.getSelfRect().height;
	}
	getSelfRect() {
		let points = this.points();
		if (points.length < 4) return {
			x: points[0] || 0,
			y: points[1] || 0,
			width: 0,
			height: 0
		};
		if (this.tension() !== 0) points = [
			points[0],
			points[1],
			...this._getTensionPoints(),
			points[points.length - 2],
			points[points.length - 1]
		];
		else if (this.bezier()) points = [
			points[0],
			points[1],
			...getBezierExtremaPoints(this.points()),
			points[points.length - 2],
			points[points.length - 1]
		];
		else points = this.points();
		let minX = points[0];
		let maxX = points[0];
		let minY = points[1];
		let maxY = points[1];
		let x, y;
		for (let i = 0; i < points.length / 2; i++) {
			x = points[i * 2];
			y = points[i * 2 + 1];
			minX = Math.min(minX, x);
			maxX = Math.max(maxX, x);
			minY = Math.min(minY, y);
			maxY = Math.max(maxY, y);
		}
		return {
			x: minX,
			y: minY,
			width: maxX - minX,
			height: maxY - minY
		};
	}
};
Line.prototype.className = "Line";
Line.prototype._attrsAffectingSize = [
	"points",
	"bezier",
	"tension"
];
_registerNode(Line);
Factory.addGetterSetter(Line, "closed", false);
Factory.addGetterSetter(Line, "bezier", false);
Factory.addGetterSetter(Line, "tension", 0, getNumberValidator());
Factory.addGetterSetter(Line, "points", [], getNumberArrayValidator());
const tValues = [
	[],
	[],
	[-.5773502691896257, .5773502691896257],
	[
		0,
		-.7745966692414834,
		.7745966692414834
	],
	[
		-.33998104358485626,
		.33998104358485626,
		-.8611363115940526,
		.8611363115940526
	],
	[
		0,
		-.5384693101056831,
		.5384693101056831,
		-.906179845938664,
		.906179845938664
	],
	[
		.6612093864662645,
		-.6612093864662645,
		-.2386191860831969,
		.2386191860831969,
		-.932469514203152,
		.932469514203152
	],
	[
		0,
		.4058451513773972,
		-.4058451513773972,
		-.7415311855993945,
		.7415311855993945,
		-.9491079123427585,
		.9491079123427585
	],
	[
		-.1834346424956498,
		.1834346424956498,
		-.525532409916329,
		.525532409916329,
		-.7966664774136267,
		.7966664774136267,
		-.9602898564975363,
		.9602898564975363
	],
	[
		0,
		-.8360311073266358,
		.8360311073266358,
		-.9681602395076261,
		.9681602395076261,
		-.3242534234038089,
		.3242534234038089,
		-.6133714327005904,
		.6133714327005904
	],
	[
		-.14887433898163122,
		.14887433898163122,
		-.4333953941292472,
		.4333953941292472,
		-.6794095682990244,
		.6794095682990244,
		-.8650633666889845,
		.8650633666889845,
		-.9739065285171717,
		.9739065285171717
	],
	[
		0,
		-.26954315595234496,
		.26954315595234496,
		-.5190961292068118,
		.5190961292068118,
		-.7301520055740494,
		.7301520055740494,
		-.8870625997680953,
		.8870625997680953,
		-.978228658146057,
		.978228658146057
	],
	[
		-.1252334085114689,
		.1252334085114689,
		-.3678314989981802,
		.3678314989981802,
		-.5873179542866175,
		.5873179542866175,
		-.7699026741943047,
		.7699026741943047,
		-.9041172563704749,
		.9041172563704749,
		-.9815606342467192,
		.9815606342467192
	],
	[
		0,
		-.2304583159551348,
		.2304583159551348,
		-.44849275103644687,
		.44849275103644687,
		-.6423493394403402,
		.6423493394403402,
		-.8015780907333099,
		.8015780907333099,
		-.9175983992229779,
		.9175983992229779,
		-.9841830547185881,
		.9841830547185881
	],
	[
		-.10805494870734367,
		.10805494870734367,
		-.31911236892788974,
		.31911236892788974,
		-.5152486363581541,
		.5152486363581541,
		-.6872929048116855,
		.6872929048116855,
		-.827201315069765,
		.827201315069765,
		-.9284348836635735,
		.9284348836635735,
		-.9862838086968123,
		.9862838086968123
	],
	[
		0,
		-.20119409399743451,
		.20119409399743451,
		-.3941513470775634,
		.3941513470775634,
		-.5709721726085388,
		.5709721726085388,
		-.7244177313601701,
		.7244177313601701,
		-.8482065834104272,
		.8482065834104272,
		-.937273392400706,
		.937273392400706,
		-.9879925180204854,
		.9879925180204854
	],
	[
		-.09501250983763744,
		.09501250983763744,
		-.2816035507792589,
		.2816035507792589,
		-.45801677765722737,
		.45801677765722737,
		-.6178762444026438,
		.6178762444026438,
		-.755404408355003,
		.755404408355003,
		-.8656312023878318,
		.8656312023878318,
		-.9445750230732326,
		.9445750230732326,
		-.9894009349916499,
		.9894009349916499
	],
	[
		0,
		-.17848418149584785,
		.17848418149584785,
		-.3512317634538763,
		.3512317634538763,
		-.5126905370864769,
		.5126905370864769,
		-.6576711592166907,
		.6576711592166907,
		-.7815140038968014,
		.7815140038968014,
		-.8802391537269859,
		.8802391537269859,
		-.9506755217687678,
		.9506755217687678,
		-.9905754753144174,
		.9905754753144174
	],
	[
		-.0847750130417353,
		.0847750130417353,
		-.2518862256915055,
		.2518862256915055,
		-.41175116146284263,
		.41175116146284263,
		-.5597708310739475,
		.5597708310739475,
		-.6916870430603532,
		.6916870430603532,
		-.8037049589725231,
		.8037049589725231,
		-.8926024664975557,
		.8926024664975557,
		-.9558239495713977,
		.9558239495713977,
		-.9915651684209309,
		.9915651684209309
	],
	[
		0,
		-.16035864564022537,
		.16035864564022537,
		-.31656409996362983,
		.31656409996362983,
		-.46457074137596094,
		.46457074137596094,
		-.600545304661681,
		.600545304661681,
		-.7209661773352294,
		.7209661773352294,
		-.8227146565371428,
		.8227146565371428,
		-.9031559036148179,
		.9031559036148179,
		-.96020815213483,
		.96020815213483,
		-.9924068438435844,
		.9924068438435844
	],
	[
		-.07652652113349734,
		.07652652113349734,
		-.22778585114164507,
		.22778585114164507,
		-.37370608871541955,
		.37370608871541955,
		-.5108670019508271,
		.5108670019508271,
		-.636053680726515,
		.636053680726515,
		-.7463319064601508,
		.7463319064601508,
		-.8391169718222188,
		.8391169718222188,
		-.912234428251326,
		.912234428251326,
		-.9639719272779138,
		.9639719272779138,
		-.9931285991850949,
		.9931285991850949
	],
	[
		0,
		-.1455618541608951,
		.1455618541608951,
		-.2880213168024011,
		.2880213168024011,
		-.4243421202074388,
		.4243421202074388,
		-.5516188358872198,
		.5516188358872198,
		-.6671388041974123,
		.6671388041974123,
		-.7684399634756779,
		.7684399634756779,
		-.8533633645833173,
		.8533633645833173,
		-.9200993341504008,
		.9200993341504008,
		-.9672268385663063,
		.9672268385663063,
		-.9937521706203895,
		.9937521706203895
	],
	[
		-.06973927331972223,
		.06973927331972223,
		-.20786042668822127,
		.20786042668822127,
		-.34193582089208424,
		.34193582089208424,
		-.469355837986757,
		.469355837986757,
		-.5876404035069116,
		.5876404035069116,
		-.6944872631866827,
		.6944872631866827,
		-.7878168059792081,
		.7878168059792081,
		-.8658125777203002,
		.8658125777203002,
		-.926956772187174,
		.926956772187174,
		-.9700604978354287,
		.9700604978354287,
		-.9942945854823992,
		.9942945854823992
	],
	[
		0,
		-.1332568242984661,
		.1332568242984661,
		-.26413568097034495,
		.26413568097034495,
		-.3903010380302908,
		.3903010380302908,
		-.5095014778460075,
		.5095014778460075,
		-.6196098757636461,
		.6196098757636461,
		-.7186613631319502,
		.7186613631319502,
		-.8048884016188399,
		.8048884016188399,
		-.8767523582704416,
		.8767523582704416,
		-.9329710868260161,
		.9329710868260161,
		-.9725424712181152,
		.9725424712181152,
		-.9947693349975522,
		.9947693349975522
	],
	[
		-.06405689286260563,
		.06405689286260563,
		-.1911188674736163,
		.1911188674736163,
		-.3150426796961634,
		.3150426796961634,
		-.4337935076260451,
		.4337935076260451,
		-.5454214713888396,
		.5454214713888396,
		-.6480936519369755,
		.6480936519369755,
		-.7401241915785544,
		.7401241915785544,
		-.820001985973903,
		.820001985973903,
		-.8864155270044011,
		.8864155270044011,
		-.9382745520027328,
		.9382745520027328,
		-.9747285559713095,
		.9747285559713095,
		-.9951872199970213,
		.9951872199970213
	]
];
const cValues = [
	[],
	[],
	[1, 1],
	[
		.8888888888888888,
		.5555555555555556,
		.5555555555555556
	],
	[
		.6521451548625461,
		.6521451548625461,
		.34785484513745385,
		.34785484513745385
	],
	[
		.5688888888888889,
		.47862867049936647,
		.47862867049936647,
		.23692688505618908,
		.23692688505618908
	],
	[
		.3607615730481386,
		.3607615730481386,
		.46791393457269104,
		.46791393457269104,
		.17132449237917036,
		.17132449237917036
	],
	[
		.4179591836734694,
		.3818300505051189,
		.3818300505051189,
		.27970539148927664,
		.27970539148927664,
		.1294849661688697,
		.1294849661688697
	],
	[
		.362683783378362,
		.362683783378362,
		.31370664587788727,
		.31370664587788727,
		.22238103445337448,
		.22238103445337448,
		.10122853629037626,
		.10122853629037626
	],
	[
		.3302393550012598,
		.1806481606948574,
		.1806481606948574,
		.08127438836157441,
		.08127438836157441,
		.31234707704000286,
		.31234707704000286,
		.26061069640293544,
		.26061069640293544
	],
	[
		.29552422471475287,
		.29552422471475287,
		.26926671930999635,
		.26926671930999635,
		.21908636251598204,
		.21908636251598204,
		.1494513491505806,
		.1494513491505806,
		.06667134430868814,
		.06667134430868814
	],
	[
		.2729250867779006,
		.26280454451024665,
		.26280454451024665,
		.23319376459199048,
		.23319376459199048,
		.18629021092773426,
		.18629021092773426,
		.1255803694649046,
		.1255803694649046,
		.05566856711617366,
		.05566856711617366
	],
	[
		.24914704581340277,
		.24914704581340277,
		.2334925365383548,
		.2334925365383548,
		.20316742672306592,
		.20316742672306592,
		.16007832854334622,
		.16007832854334622,
		.10693932599531843,
		.10693932599531843,
		.04717533638651183,
		.04717533638651183
	],
	[
		.2325515532308739,
		.22628318026289723,
		.22628318026289723,
		.2078160475368885,
		.2078160475368885,
		.17814598076194574,
		.17814598076194574,
		.13887351021978725,
		.13887351021978725,
		.09212149983772845,
		.09212149983772845,
		.04048400476531588,
		.04048400476531588
	],
	[
		.2152638534631578,
		.2152638534631578,
		.2051984637212956,
		.2051984637212956,
		.18553839747793782,
		.18553839747793782,
		.15720316715819355,
		.15720316715819355,
		.12151857068790319,
		.12151857068790319,
		.08015808715976021,
		.08015808715976021,
		.03511946033175186,
		.03511946033175186
	],
	[
		.2025782419255613,
		.19843148532711158,
		.19843148532711158,
		.1861610000155622,
		.1861610000155622,
		.16626920581699392,
		.16626920581699392,
		.13957067792615432,
		.13957067792615432,
		.10715922046717194,
		.10715922046717194,
		.07036604748810812,
		.07036604748810812,
		.03075324199611727,
		.03075324199611727
	],
	[
		.1894506104550685,
		.1894506104550685,
		.18260341504492358,
		.18260341504492358,
		.16915651939500254,
		.16915651939500254,
		.14959598881657674,
		.14959598881657674,
		.12462897125553388,
		.12462897125553388,
		.09515851168249279,
		.09515851168249279,
		.062253523938647894,
		.062253523938647894,
		.027152459411754096,
		.027152459411754096
	],
	[
		.17944647035620653,
		.17656270536699264,
		.17656270536699264,
		.16800410215645004,
		.16800410215645004,
		.15404576107681028,
		.15404576107681028,
		.13513636846852548,
		.13513636846852548,
		.11188384719340397,
		.11188384719340397,
		.08503614831717918,
		.08503614831717918,
		.0554595293739872,
		.0554595293739872,
		.02414830286854793,
		.02414830286854793
	],
	[
		.1691423829631436,
		.1691423829631436,
		.16427648374583273,
		.16427648374583273,
		.15468467512626524,
		.15468467512626524,
		.14064291467065065,
		.14064291467065065,
		.12255520671147846,
		.12255520671147846,
		.10094204410628717,
		.10094204410628717,
		.07642573025488905,
		.07642573025488905,
		.0497145488949698,
		.0497145488949698,
		.02161601352648331,
		.02161601352648331
	],
	[
		.1610544498487837,
		.15896884339395434,
		.15896884339395434,
		.15276604206585967,
		.15276604206585967,
		.1426067021736066,
		.1426067021736066,
		.12875396253933621,
		.12875396253933621,
		.11156664554733399,
		.11156664554733399,
		.09149002162245,
		.09149002162245,
		.06904454273764123,
		.06904454273764123,
		.0448142267656996,
		.0448142267656996,
		.019461788229726478,
		.019461788229726478
	],
	[
		.15275338713072584,
		.15275338713072584,
		.14917298647260374,
		.14917298647260374,
		.14209610931838204,
		.14209610931838204,
		.13168863844917664,
		.13168863844917664,
		.11819453196151841,
		.11819453196151841,
		.10193011981724044,
		.10193011981724044,
		.08327674157670475,
		.08327674157670475,
		.06267204833410907,
		.06267204833410907,
		.04060142980038694,
		.04060142980038694,
		.017614007139152118,
		.017614007139152118
	],
	[
		.14608113364969041,
		.14452440398997005,
		.14452440398997005,
		.13988739479107315,
		.13988739479107315,
		.13226893863333747,
		.13226893863333747,
		.12183141605372853,
		.12183141605372853,
		.10879729916714838,
		.10879729916714838,
		.09344442345603386,
		.09344442345603386,
		.0761001136283793,
		.0761001136283793,
		.057134425426857205,
		.057134425426857205,
		.036953789770852494,
		.036953789770852494,
		.016017228257774335,
		.016017228257774335
	],
	[
		.13925187285563198,
		.13925187285563198,
		.13654149834601517,
		.13654149834601517,
		.13117350478706238,
		.13117350478706238,
		.12325237681051242,
		.12325237681051242,
		.11293229608053922,
		.11293229608053922,
		.10041414444288096,
		.10041414444288096,
		.08594160621706773,
		.08594160621706773,
		.06979646842452049,
		.06979646842452049,
		.052293335152683286,
		.052293335152683286,
		.03377490158481415,
		.03377490158481415,
		.0146279952982722,
		.0146279952982722
	],
	[
		.13365457218610619,
		.1324620394046966,
		.1324620394046966,
		.12890572218808216,
		.12890572218808216,
		.12304908430672953,
		.12304908430672953,
		.11499664022241136,
		.11499664022241136,
		.10489209146454141,
		.10489209146454141,
		.09291576606003515,
		.09291576606003515,
		.07928141177671895,
		.07928141177671895,
		.06423242140852585,
		.06423242140852585,
		.04803767173108467,
		.04803767173108467,
		.030988005856979445,
		.030988005856979445,
		.013411859487141771,
		.013411859487141771
	],
	[
		.12793819534675216,
		.12793819534675216,
		.1258374563468283,
		.1258374563468283,
		.12167047292780339,
		.12167047292780339,
		.1155056680537256,
		.1155056680537256,
		.10744427011596563,
		.10744427011596563,
		.09761865210411388,
		.09761865210411388,
		.08619016153195327,
		.08619016153195327,
		.0733464814110803,
		.0733464814110803,
		.05929858491543678,
		.05929858491543678,
		.04427743881741981,
		.04427743881741981,
		.028531388628933663,
		.028531388628933663,
		.0123412297999872,
		.0123412297999872
	]
];
const binomialCoefficients = [
	[1],
	[1, 1],
	[
		1,
		2,
		1
	],
	[
		1,
		3,
		3,
		1
	]
];
const getCubicArcLength = (xs, ys, t) => {
	let sum;
	let correctedT;
	const n = 20;
	const z = t / 2;
	sum = 0;
	for (let i = 0; i < n; i++) {
		correctedT = z * tValues[n][i] + z;
		sum += cValues[n][i] * BFunc(xs, ys, correctedT);
	}
	return z * sum;
};
const getQuadraticArcLength = (xs, ys, t) => {
	if (t === void 0) t = 1;
	const ax = xs[0] - 2 * xs[1] + xs[2];
	const ay = ys[0] - 2 * ys[1] + ys[2];
	const bx = 2 * xs[1] - 2 * xs[0];
	const by = 2 * ys[1] - 2 * ys[0];
	const A = 4 * (ax * ax + ay * ay);
	const B = 4 * (ax * bx + ay * by);
	const C = bx * bx + by * by;
	if (A === 0) return t * Math.sqrt(Math.pow(xs[2] - xs[0], 2) + Math.pow(ys[2] - ys[0], 2));
	const b = B / (2 * A);
	const c = C / A;
	const u = t + b;
	const k = c - b * b;
	const uuk = u * u + k > 0 ? Math.sqrt(u * u + k) : 0;
	const bbk = b * b + k > 0 ? Math.sqrt(b * b + k) : 0;
	const term = b + Math.sqrt(b * b + k) !== 0 ? k * Math.log(Math.abs((u + uuk) / (b + bbk))) : 0;
	return Math.sqrt(A) / 2 * (u * uuk - b * bbk + term);
};
function BFunc(xs, ys, t) {
	const xbase = getDerivative(1, t, xs);
	const ybase = getDerivative(1, t, ys);
	const combined = xbase * xbase + ybase * ybase;
	return Math.sqrt(combined);
}
var getDerivative = (derivative, t, vs) => {
	const n = vs.length - 1;
	let _vs;
	let value;
	if (n === 0) return 0;
	if (derivative === 0) {
		value = 0;
		for (let k = 0; k <= n; k++) value += binomialCoefficients[n][k] * Math.pow(1 - t, n - k) * Math.pow(t, k) * vs[k];
		return value;
	} else {
		_vs = new Array(n);
		for (let k = 0; k < n; k++) _vs[k] = n * (vs[k + 1] - vs[k]);
		return getDerivative(derivative - 1, t, _vs);
	}
};
const t2length = (length$1, totalLength, func) => {
	let error = 1;
	let t = length$1 / totalLength;
	let step = (length$1 - func(t)) / totalLength;
	let numIterations = 0;
	while (error > .001) {
		const increasedTLength = func(t + step);
		const increasedTError = Math.abs(length$1 - increasedTLength) / totalLength;
		if (increasedTError < error) {
			error = increasedTError;
			t += step;
		} else {
			const decreasedTLength = func(t - step);
			const decreasedTError = Math.abs(length$1 - decreasedTLength) / totalLength;
			if (decreasedTError < error) {
				error = decreasedTError;
				t -= step;
			} else step /= 2;
		}
		numIterations++;
		if (numIterations > 500) break;
	}
	return t;
};
var Path = class Path extends Shape {
	constructor(config) {
		super(config);
		this.dataArray = [];
		this.pathLength = 0;
		this._readDataAttribute();
		this.on("dataChange.konva", function() {
			this._readDataAttribute();
		});
	}
	_readDataAttribute() {
		this.dataArray = Path.parsePathData(this.data());
		this.pathLength = Path.getPathLength(this.dataArray);
	}
	_sceneFunc(context) {
		const ca = this.dataArray;
		context.beginPath();
		let isClosed = false;
		for (let n = 0; n < ca.length; n++) {
			const c = ca[n].command;
			const p = ca[n].points;
			switch (c) {
				case "L":
					context.lineTo(p[0], p[1]);
					break;
				case "M":
					context.moveTo(p[0], p[1]);
					break;
				case "C":
					context.bezierCurveTo(p[0], p[1], p[2], p[3], p[4], p[5]);
					break;
				case "Q":
					context.quadraticCurveTo(p[0], p[1], p[2], p[3]);
					break;
				case "A":
					const cx = p[0], cy = p[1], rx = p[2], ry = p[3], theta = p[4], dTheta = p[5], psi = p[6], fs = p[7];
					const r = rx > ry ? rx : ry;
					const scaleX = rx > ry ? 1 : rx / ry;
					const scaleY = rx > ry ? ry / rx : 1;
					context.translate(cx, cy);
					context.rotate(psi);
					context.scale(scaleX, scaleY);
					context.arc(0, 0, r, theta, theta + dTheta, 1 - fs);
					context.scale(1 / scaleX, 1 / scaleY);
					context.rotate(-psi);
					context.translate(-cx, -cy);
					break;
				case "z":
					isClosed = true;
					context.closePath();
					break;
			}
		}
		if (!isClosed && !this.hasFill()) context.strokeShape(this);
		else context.fillStrokeShape(this);
	}
	getSelfRect() {
		let points = [];
		this.dataArray.forEach(function(data) {
			if (data.command === "A") {
				const start = data.points[4];
				const dTheta = data.points[5];
				const end = data.points[4] + dTheta;
				let inc = Math.PI / 180;
				if (Math.abs(start - end) < inc) inc = Math.abs(start - end);
				if (dTheta < 0) for (let t = start - inc; t > end; t -= inc) {
					const point = Path.getPointOnEllipticalArc(data.points[0], data.points[1], data.points[2], data.points[3], t, 0);
					points.push(point.x, point.y);
				}
				else for (let t = start + inc; t < end; t += inc) {
					const point = Path.getPointOnEllipticalArc(data.points[0], data.points[1], data.points[2], data.points[3], t, 0);
					points.push(point.x, point.y);
				}
			} else if (data.command === "C") for (let t = 0; t <= 1; t += .01) {
				const point = Path.getPointOnCubicBezier(t, data.start.x, data.start.y, data.points[0], data.points[1], data.points[2], data.points[3], data.points[4], data.points[5]);
				points.push(point.x, point.y);
			}
			else points = points.concat(data.points);
		});
		let minX = points[0];
		let maxX = points[0];
		let minY = points[1];
		let maxY = points[1];
		let x, y;
		for (let i = 0; i < points.length / 2; i++) {
			x = points[i * 2];
			y = points[i * 2 + 1];
			if (!isNaN(x)) {
				minX = Math.min(minX, x);
				maxX = Math.max(maxX, x);
			}
			if (!isNaN(y)) {
				minY = Math.min(minY, y);
				maxY = Math.max(maxY, y);
			}
		}
		return {
			x: minX,
			y: minY,
			width: maxX - minX,
			height: maxY - minY
		};
	}
	getLength() {
		return this.pathLength;
	}
	getPointAtLength(length$1) {
		return Path.getPointAtLengthOfDataArray(length$1, this.dataArray);
	}
	static getLineLength(x1, y1, x2, y2) {
		return Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1));
	}
	static getPathLength(dataArray) {
		let pathLength = 0;
		for (let i = 0; i < dataArray.length; ++i) pathLength += dataArray[i].pathLength;
		return pathLength;
	}
	static getPointAtLengthOfDataArray(length$1, dataArray) {
		let points, i = 0, ii = dataArray.length;
		if (!ii) return null;
		while (i < ii && length$1 > dataArray[i].pathLength) {
			length$1 -= dataArray[i].pathLength;
			++i;
		}
		if (i === ii) {
			points = dataArray[i - 1].points.slice(-2);
			return {
				x: points[0],
				y: points[1]
			};
		}
		if (length$1 < .01) if (dataArray[i].command === "M") {
			points = dataArray[i].points.slice(0, 2);
			return {
				x: points[0],
				y: points[1]
			};
		} else return {
			x: dataArray[i].start.x,
			y: dataArray[i].start.y
		};
		const cp = dataArray[i];
		const p = cp.points;
		switch (cp.command) {
			case "L": return Path.getPointOnLine(length$1, cp.start.x, cp.start.y, p[0], p[1]);
			case "C": return Path.getPointOnCubicBezier(t2length(length$1, Path.getPathLength(dataArray), (i$1) => {
				return getCubicArcLength([
					cp.start.x,
					p[0],
					p[2],
					p[4]
				], [
					cp.start.y,
					p[1],
					p[3],
					p[5]
				], i$1);
			}), cp.start.x, cp.start.y, p[0], p[1], p[2], p[3], p[4], p[5]);
			case "Q": return Path.getPointOnQuadraticBezier(t2length(length$1, Path.getPathLength(dataArray), (i$1) => {
				return getQuadraticArcLength([
					cp.start.x,
					p[0],
					p[2]
				], [
					cp.start.y,
					p[1],
					p[3]
				], i$1);
			}), cp.start.x, cp.start.y, p[0], p[1], p[2], p[3]);
			case "A":
				const cx = p[0], cy = p[1], rx = p[2], ry = p[3], dTheta = p[5], psi = p[6];
				let theta = p[4];
				theta += dTheta * length$1 / cp.pathLength;
				return Path.getPointOnEllipticalArc(cx, cy, rx, ry, theta, psi);
		}
		return null;
	}
	static getPointOnLine(dist, P1x, P1y, P2x, P2y, fromX, fromY) {
		fromX = fromX !== null && fromX !== void 0 ? fromX : P1x;
		fromY = fromY !== null && fromY !== void 0 ? fromY : P1y;
		const len = this.getLineLength(P1x, P1y, P2x, P2y);
		if (len < 1e-10) return {
			x: P1x,
			y: P1y
		};
		if (P2x === P1x) return {
			x: fromX,
			y: fromY + (P2y > P1y ? dist : -dist)
		};
		const m = (P2y - P1y) / (P2x - P1x);
		const run = Math.sqrt(dist * dist / (1 + m * m)) * (P2x < P1x ? -1 : 1);
		const rise = m * run;
		if (Math.abs(fromY - P1y - m * (fromX - P1x)) < 1e-10) return {
			x: fromX + run,
			y: fromY + rise
		};
		const u = ((fromX - P1x) * (P2x - P1x) + (fromY - P1y) * (P2y - P1y)) / (len * len);
		const ix = P1x + u * (P2x - P1x);
		const iy = P1y + u * (P2y - P1y);
		const pRise = this.getLineLength(fromX, fromY, ix, iy);
		const pRun = Math.sqrt(dist * dist - pRise * pRise);
		const adjustedRun = Math.sqrt(pRun * pRun / (1 + m * m)) * (P2x < P1x ? -1 : 1);
		const adjustedRise = m * adjustedRun;
		return {
			x: ix + adjustedRun,
			y: iy + adjustedRise
		};
	}
	static getPointOnCubicBezier(pct, P1x, P1y, P2x, P2y, P3x, P3y, P4x, P4y) {
		function CB1(t) {
			return t * t * t;
		}
		function CB2(t) {
			return 3 * t * t * (1 - t);
		}
		function CB3(t) {
			return 3 * t * (1 - t) * (1 - t);
		}
		function CB4(t) {
			return (1 - t) * (1 - t) * (1 - t);
		}
		return {
			x: P4x * CB1(pct) + P3x * CB2(pct) + P2x * CB3(pct) + P1x * CB4(pct),
			y: P4y * CB1(pct) + P3y * CB2(pct) + P2y * CB3(pct) + P1y * CB4(pct)
		};
	}
	static getPointOnQuadraticBezier(pct, P1x, P1y, P2x, P2y, P3x, P3y) {
		function QB1(t) {
			return t * t;
		}
		function QB2(t) {
			return 2 * t * (1 - t);
		}
		function QB3(t) {
			return (1 - t) * (1 - t);
		}
		return {
			x: P3x * QB1(pct) + P2x * QB2(pct) + P1x * QB3(pct),
			y: P3y * QB1(pct) + P2y * QB2(pct) + P1y * QB3(pct)
		};
	}
	static getPointOnEllipticalArc(cx, cy, rx, ry, theta, psi) {
		const cosPsi = Math.cos(psi), sinPsi = Math.sin(psi);
		const pt = {
			x: rx * Math.cos(theta),
			y: ry * Math.sin(theta)
		};
		return {
			x: cx + (pt.x * cosPsi - pt.y * sinPsi),
			y: cy + (pt.x * sinPsi + pt.y * cosPsi)
		};
	}
	static parsePathData(data) {
		if (!data) return [];
		let cs = data;
		const cc = [
			"m",
			"M",
			"l",
			"L",
			"v",
			"V",
			"h",
			"H",
			"z",
			"Z",
			"c",
			"C",
			"q",
			"Q",
			"t",
			"T",
			"s",
			"S",
			"a",
			"A"
		];
		cs = cs.replace(new RegExp(" ", "g"), ",");
		for (let n = 0; n < cc.length; n++) cs = cs.replace(new RegExp(cc[n], "g"), "|" + cc[n]);
		const arr = cs.split("|");
		const ca = [];
		const coords = [];
		let cpx = 0;
		let cpy = 0;
		const re = /([-+]?((\d+\.\d+)|((\d+)|(\.\d+)))(?:e[-+]?\d+)?)/gi;
		let match;
		for (let n = 1; n < arr.length; n++) {
			let str = arr[n];
			let c = str.charAt(0);
			str = str.slice(1);
			coords.length = 0;
			while (match = re.exec(str)) coords.push(match[0]);
			let p = [];
			let arcParamIndex = c === "A" || c === "a" ? 0 : -1;
			for (let j = 0, jlen = coords.length; j < jlen; j++) {
				const token = coords[j];
				if (token === "00") {
					p.push(0, 0);
					if (arcParamIndex >= 0) {
						arcParamIndex += 2;
						if (arcParamIndex >= 7) arcParamIndex -= 7;
					}
					continue;
				}
				if (arcParamIndex >= 0) {
					if (arcParamIndex === 3) {
						if (/^[01]{2}\d+(?:\.\d+)?$/.test(token)) {
							p.push(parseInt(token[0], 10));
							p.push(parseInt(token[1], 10));
							p.push(parseFloat(token.slice(2)));
							arcParamIndex += 3;
							if (arcParamIndex >= 7) arcParamIndex -= 7;
							continue;
						}
						if (token === "11" || token === "10" || token === "01") {
							p.push(parseInt(token[0], 10));
							p.push(parseInt(token[1], 10));
							arcParamIndex += 2;
							if (arcParamIndex >= 7) arcParamIndex -= 7;
							continue;
						}
						if (token === "0" || token === "1") {
							p.push(parseInt(token, 10));
							arcParamIndex += 1;
							if (arcParamIndex >= 7) arcParamIndex -= 7;
							continue;
						}
					} else if (arcParamIndex === 4) {
						if (/^[01]\d+(?:\.\d+)?$/.test(token)) {
							p.push(parseInt(token[0], 10));
							p.push(parseFloat(token.slice(1)));
							arcParamIndex += 2;
							if (arcParamIndex >= 7) arcParamIndex -= 7;
							continue;
						}
						if (token === "0" || token === "1") {
							p.push(parseInt(token, 10));
							arcParamIndex += 1;
							if (arcParamIndex >= 7) arcParamIndex -= 7;
							continue;
						}
					}
					const parsedArc = parseFloat(token);
					if (!isNaN(parsedArc)) p.push(parsedArc);
					else p.push(0);
					arcParamIndex += 1;
					if (arcParamIndex >= 7) arcParamIndex -= 7;
				} else {
					const parsed = parseFloat(token);
					if (!isNaN(parsed)) p.push(parsed);
					else p.push(0);
				}
			}
			while (p.length > 0) {
				if (isNaN(p[0])) break;
				let cmd = "";
				let points = [];
				const startX = cpx, startY = cpy;
				let prevCmd, ctlPtx, ctlPty;
				let rx, ry, psi, fa, fs, x1, y1;
				switch (c) {
					case "l":
						cpx += p.shift();
						cpy += p.shift();
						cmd = "L";
						points.push(cpx, cpy);
						break;
					case "L":
						cpx = p.shift();
						cpy = p.shift();
						points.push(cpx, cpy);
						break;
					case "m":
						const dx = p.shift();
						const dy = p.shift();
						cpx += dx;
						cpy += dy;
						cmd = "M";
						if (ca.length > 2 && ca[ca.length - 1].command === "z") {
							for (let idx = ca.length - 2; idx >= 0; idx--) if (ca[idx].command === "M") {
								cpx = ca[idx].points[0] + dx;
								cpy = ca[idx].points[1] + dy;
								break;
							}
						}
						points.push(cpx, cpy);
						c = "l";
						break;
					case "M":
						cpx = p.shift();
						cpy = p.shift();
						cmd = "M";
						points.push(cpx, cpy);
						c = "L";
						break;
					case "h":
						cpx += p.shift();
						cmd = "L";
						points.push(cpx, cpy);
						break;
					case "H":
						cpx = p.shift();
						cmd = "L";
						points.push(cpx, cpy);
						break;
					case "v":
						cpy += p.shift();
						cmd = "L";
						points.push(cpx, cpy);
						break;
					case "V":
						cpy = p.shift();
						cmd = "L";
						points.push(cpx, cpy);
						break;
					case "C":
						points.push(p.shift(), p.shift(), p.shift(), p.shift());
						cpx = p.shift();
						cpy = p.shift();
						points.push(cpx, cpy);
						break;
					case "c":
						points.push(cpx + p.shift(), cpy + p.shift(), cpx + p.shift(), cpy + p.shift());
						cpx += p.shift();
						cpy += p.shift();
						cmd = "C";
						points.push(cpx, cpy);
						break;
					case "S":
						ctlPtx = cpx;
						ctlPty = cpy;
						prevCmd = ca[ca.length - 1];
						if (prevCmd.command === "C") {
							ctlPtx = cpx + (cpx - prevCmd.points[2]);
							ctlPty = cpy + (cpy - prevCmd.points[3]);
						}
						points.push(ctlPtx, ctlPty, p.shift(), p.shift());
						cpx = p.shift();
						cpy = p.shift();
						cmd = "C";
						points.push(cpx, cpy);
						break;
					case "s":
						ctlPtx = cpx;
						ctlPty = cpy;
						prevCmd = ca[ca.length - 1];
						if (prevCmd.command === "C") {
							ctlPtx = cpx + (cpx - prevCmd.points[2]);
							ctlPty = cpy + (cpy - prevCmd.points[3]);
						}
						points.push(ctlPtx, ctlPty, cpx + p.shift(), cpy + p.shift());
						cpx += p.shift();
						cpy += p.shift();
						cmd = "C";
						points.push(cpx, cpy);
						break;
					case "Q":
						points.push(p.shift(), p.shift());
						cpx = p.shift();
						cpy = p.shift();
						points.push(cpx, cpy);
						break;
					case "q":
						points.push(cpx + p.shift(), cpy + p.shift());
						cpx += p.shift();
						cpy += p.shift();
						cmd = "Q";
						points.push(cpx, cpy);
						break;
					case "T":
						ctlPtx = cpx;
						ctlPty = cpy;
						prevCmd = ca[ca.length - 1];
						if (prevCmd.command === "Q") {
							ctlPtx = cpx + (cpx - prevCmd.points[0]);
							ctlPty = cpy + (cpy - prevCmd.points[1]);
						}
						cpx = p.shift();
						cpy = p.shift();
						cmd = "Q";
						points.push(ctlPtx, ctlPty, cpx, cpy);
						break;
					case "t":
						ctlPtx = cpx;
						ctlPty = cpy;
						prevCmd = ca[ca.length - 1];
						if (prevCmd.command === "Q") {
							ctlPtx = cpx + (cpx - prevCmd.points[0]);
							ctlPty = cpy + (cpy - prevCmd.points[1]);
						}
						cpx += p.shift();
						cpy += p.shift();
						cmd = "Q";
						points.push(ctlPtx, ctlPty, cpx, cpy);
						break;
					case "A":
						rx = p.shift();
						ry = p.shift();
						psi = p.shift();
						fa = p.shift();
						fs = p.shift();
						x1 = cpx;
						y1 = cpy;
						cpx = p.shift();
						cpy = p.shift();
						cmd = "A";
						points = this.convertEndpointToCenterParameterization(x1, y1, cpx, cpy, fa, fs, rx, ry, psi);
						break;
					case "a":
						rx = p.shift();
						ry = p.shift();
						psi = p.shift();
						fa = p.shift();
						fs = p.shift();
						x1 = cpx;
						y1 = cpy;
						cpx += p.shift();
						cpy += p.shift();
						cmd = "A";
						points = this.convertEndpointToCenterParameterization(x1, y1, cpx, cpy, fa, fs, rx, ry, psi);
						break;
				}
				ca.push({
					command: cmd || c,
					points,
					start: {
						x: startX,
						y: startY
					},
					pathLength: this.calcLength(startX, startY, cmd || c, points)
				});
			}
			if (c === "z" || c === "Z") ca.push({
				command: "z",
				points: [],
				start: void 0,
				pathLength: 0
			});
		}
		return ca;
	}
	static calcLength(x, y, cmd, points) {
		let len, p1, p2, t;
		const path = Path;
		switch (cmd) {
			case "L": return path.getLineLength(x, y, points[0], points[1]);
			case "C": return getCubicArcLength([
				x,
				points[0],
				points[2],
				points[4]
			], [
				y,
				points[1],
				points[3],
				points[5]
			], 1);
			case "Q": return getQuadraticArcLength([
				x,
				points[0],
				points[2]
			], [
				y,
				points[1],
				points[3]
			], 1);
			case "A":
				len = 0;
				const start = points[4];
				const dTheta = points[5];
				const end = points[4] + dTheta;
				let inc = Math.PI / 180;
				if (Math.abs(start - end) < inc) inc = Math.abs(start - end);
				p1 = path.getPointOnEllipticalArc(points[0], points[1], points[2], points[3], start, 0);
				if (dTheta < 0) for (t = start - inc; t > end; t -= inc) {
					p2 = path.getPointOnEllipticalArc(points[0], points[1], points[2], points[3], t, 0);
					len += path.getLineLength(p1.x, p1.y, p2.x, p2.y);
					p1 = p2;
				}
				else for (t = start + inc; t < end; t += inc) {
					p2 = path.getPointOnEllipticalArc(points[0], points[1], points[2], points[3], t, 0);
					len += path.getLineLength(p1.x, p1.y, p2.x, p2.y);
					p1 = p2;
				}
				p2 = path.getPointOnEllipticalArc(points[0], points[1], points[2], points[3], end, 0);
				len += path.getLineLength(p1.x, p1.y, p2.x, p2.y);
				return len;
		}
		return 0;
	}
	static convertEndpointToCenterParameterization(x1, y1, x2, y2, fa, fs, rx, ry, psiDeg) {
		const psi = psiDeg * (Math.PI / 180);
		const xp = Math.cos(psi) * (x1 - x2) / 2 + Math.sin(psi) * (y1 - y2) / 2;
		const yp = -1 * Math.sin(psi) * (x1 - x2) / 2 + Math.cos(psi) * (y1 - y2) / 2;
		const lambda = xp * xp / (rx * rx) + yp * yp / (ry * ry);
		if (lambda > 1) {
			rx *= Math.sqrt(lambda);
			ry *= Math.sqrt(lambda);
		}
		let f = Math.sqrt((rx * rx * (ry * ry) - rx * rx * (yp * yp) - ry * ry * (xp * xp)) / (rx * rx * (yp * yp) + ry * ry * (xp * xp)));
		if (fa === fs) f *= -1;
		if (isNaN(f)) f = 0;
		const cxp = f * rx * yp / ry;
		const cyp = f * -ry * xp / rx;
		const cx = (x1 + x2) / 2 + Math.cos(psi) * cxp - Math.sin(psi) * cyp;
		const cy = (y1 + y2) / 2 + Math.sin(psi) * cxp + Math.cos(psi) * cyp;
		const vMag = function(v$1) {
			return Math.sqrt(v$1[0] * v$1[0] + v$1[1] * v$1[1]);
		};
		const vRatio = function(u$1, v$1) {
			return (u$1[0] * v$1[0] + u$1[1] * v$1[1]) / (vMag(u$1) * vMag(v$1));
		};
		const vAngle = function(u$1, v$1) {
			return (u$1[0] * v$1[1] < u$1[1] * v$1[0] ? -1 : 1) * Math.acos(vRatio(u$1, v$1));
		};
		const theta = vAngle([1, 0], [(xp - cxp) / rx, (yp - cyp) / ry]);
		const u = [(xp - cxp) / rx, (yp - cyp) / ry];
		const v = [(-1 * xp - cxp) / rx, (-1 * yp - cyp) / ry];
		let dTheta = vAngle(u, v);
		if (vRatio(u, v) <= -1) dTheta = Math.PI;
		if (vRatio(u, v) >= 1) dTheta = 0;
		if (fs === 0 && dTheta > 0) dTheta = dTheta - 2 * Math.PI;
		if (fs === 1 && dTheta < 0) dTheta = dTheta + 2 * Math.PI;
		return [
			cx,
			cy,
			rx,
			ry,
			theta,
			dTheta,
			psi,
			fs
		];
	}
};
Path.prototype.className = "Path";
Path.prototype._attrsAffectingSize = ["data"];
_registerNode(Path);
Factory.addGetterSetter(Path, "data");
var Arrow = class extends Line {
	_sceneFunc(ctx) {
		super._sceneFunc(ctx);
		const PI2 = Math.PI * 2;
		const points = this.points();
		let tp = points;
		const fromTension = this.tension() !== 0 && points.length > 4;
		if (fromTension) tp = this.getTensionPoints();
		const length$1 = this.pointerLength();
		const n = points.length;
		let dx, dy;
		if (fromTension) {
			const lp = [
				tp[tp.length - 4],
				tp[tp.length - 3],
				tp[tp.length - 2],
				tp[tp.length - 1],
				points[n - 2],
				points[n - 1]
			];
			const lastLength = Path.calcLength(tp[tp.length - 4], tp[tp.length - 3], "C", lp);
			const previous = Path.getPointOnQuadraticBezier(Math.min(1, 1 - length$1 / lastLength), lp[0], lp[1], lp[2], lp[3], lp[4], lp[5]);
			dx = points[n - 2] - previous.x;
			dy = points[n - 1] - previous.y;
		} else {
			dx = points[n - 2] - points[n - 4];
			dy = points[n - 1] - points[n - 3];
		}
		const radians = (Math.atan2(dy, dx) + PI2) % PI2;
		const width = this.pointerWidth();
		if (this.pointerAtEnding()) {
			ctx.save();
			ctx.beginPath();
			ctx.translate(points[n - 2], points[n - 1]);
			ctx.rotate(radians);
			ctx.moveTo(0, 0);
			ctx.lineTo(-length$1, width / 2);
			ctx.lineTo(-length$1, -width / 2);
			ctx.closePath();
			ctx.restore();
			this.__fillStroke(ctx);
		}
		if (this.pointerAtBeginning()) {
			ctx.save();
			ctx.beginPath();
			ctx.translate(points[0], points[1]);
			if (fromTension) {
				dx = (tp[0] + tp[2]) / 2 - points[0];
				dy = (tp[1] + tp[3]) / 2 - points[1];
			} else {
				dx = points[2] - points[0];
				dy = points[3] - points[1];
			}
			ctx.rotate((Math.atan2(-dy, -dx) + PI2) % PI2);
			ctx.moveTo(0, 0);
			ctx.lineTo(-length$1, width / 2);
			ctx.lineTo(-length$1, -width / 2);
			ctx.closePath();
			ctx.restore();
			this.__fillStroke(ctx);
		}
	}
	__fillStroke(ctx) {
		const isDashEnabled = this.dashEnabled();
		if (isDashEnabled) {
			this.attrs.dashEnabled = false;
			ctx.setLineDash([]);
		}
		ctx.fillStrokeShape(this);
		if (isDashEnabled) this.attrs.dashEnabled = true;
	}
	getSelfRect() {
		const lineRect = super.getSelfRect();
		const offset = this.pointerWidth() / 2;
		return {
			x: lineRect.x,
			y: lineRect.y - offset,
			width: lineRect.width,
			height: lineRect.height + offset * 2
		};
	}
};
Arrow.prototype.className = "Arrow";
_registerNode(Arrow);
Factory.addGetterSetter(Arrow, "pointerLength", 10, getNumberValidator());
Factory.addGetterSetter(Arrow, "pointerWidth", 10, getNumberValidator());
Factory.addGetterSetter(Arrow, "pointerAtBeginning", false);
Factory.addGetterSetter(Arrow, "pointerAtEnding", true);
var Circle = class extends Shape {
	_sceneFunc(context) {
		context.beginPath();
		context.arc(0, 0, this.attrs.radius || 0, 0, Math.PI * 2, false);
		context.closePath();
		context.fillStrokeShape(this);
	}
	getWidth() {
		return this.radius() * 2;
	}
	getHeight() {
		return this.radius() * 2;
	}
	setWidth(width) {
		if (this.radius() !== width / 2) this.radius(width / 2);
	}
	setHeight(height) {
		if (this.radius() !== height / 2) this.radius(height / 2);
	}
};
Circle.prototype._centroid = true;
Circle.prototype.className = "Circle";
Circle.prototype._attrsAffectingSize = ["radius"];
_registerNode(Circle);
Factory.addGetterSetter(Circle, "radius", 0, getNumberValidator());
var Ellipse = class extends Shape {
	_sceneFunc(context) {
		const rx = this.radiusX(), ry = this.radiusY();
		context.beginPath();
		context.save();
		if (rx !== ry) context.scale(1, ry / rx);
		context.arc(0, 0, rx, 0, Math.PI * 2, false);
		context.restore();
		context.closePath();
		context.fillStrokeShape(this);
	}
	getWidth() {
		return this.radiusX() * 2;
	}
	getHeight() {
		return this.radiusY() * 2;
	}
	setWidth(width) {
		this.radiusX(width / 2);
	}
	setHeight(height) {
		this.radiusY(height / 2);
	}
};
Ellipse.prototype.className = "Ellipse";
Ellipse.prototype._centroid = true;
Ellipse.prototype._attrsAffectingSize = ["radiusX", "radiusY"];
_registerNode(Ellipse);
Factory.addComponentsGetterSetter(Ellipse, "radius", ["x", "y"]);
Factory.addGetterSetter(Ellipse, "radiusX", 0, getNumberValidator());
Factory.addGetterSetter(Ellipse, "radiusY", 0, getNumberValidator());
var Image = class Image extends Shape {
	constructor(attrs) {
		super(attrs);
		this._loadListener = () => {
			this._requestDraw();
		};
		this.on("imageChange.konva", (props) => {
			this._removeImageLoad(props.oldVal);
			this._setImageLoad();
		});
		this._setImageLoad();
	}
	_setImageLoad() {
		const image = this.image();
		if (image && image.complete) return;
		if (image && image.readyState === 4) return;
		if (image && image["addEventListener"]) image["addEventListener"]("load", this._loadListener);
	}
	_removeImageLoad(image) {
		if (image && image["removeEventListener"]) image["removeEventListener"]("load", this._loadListener);
	}
	destroy() {
		this._removeImageLoad(this.image());
		super.destroy();
		return this;
	}
	_useBufferCanvas() {
		const hasCornerRadius = !!this.cornerRadius();
		const hasShadow = this.hasShadow();
		if (hasCornerRadius && hasShadow) return true;
		return super._useBufferCanvas(true);
	}
	_sceneFunc(context) {
		const width = this.getWidth();
		const height = this.getHeight();
		const cornerRadius = this.cornerRadius();
		const image = this.attrs.image;
		let params;
		if (image) {
			const cropWidth = this.attrs.cropWidth;
			const cropHeight = this.attrs.cropHeight;
			if (cropWidth && cropHeight) params = [
				image,
				this.cropX(),
				this.cropY(),
				cropWidth,
				cropHeight,
				0,
				0,
				width,
				height
			];
			else params = [
				image,
				0,
				0,
				width,
				height
			];
		}
		if (this.hasFill() || this.hasStroke() || cornerRadius) {
			context.beginPath();
			cornerRadius ? Util.drawRoundedRectPath(context, width, height, cornerRadius) : context.rect(0, 0, width, height);
			context.closePath();
			context.fillStrokeShape(this);
		}
		if (image) {
			if (cornerRadius) context.clip();
			context.drawImage.apply(context, params);
		}
	}
	_hitFunc(context) {
		const width = this.width(), height = this.height(), cornerRadius = this.cornerRadius();
		context.beginPath();
		if (!cornerRadius) context.rect(0, 0, width, height);
		else Util.drawRoundedRectPath(context, width, height, cornerRadius);
		context.closePath();
		context.fillStrokeShape(this);
	}
	getWidth() {
		var _a, _b, _c;
		return (_c = (_a = this.attrs.width) !== null && _a !== void 0 ? _a : (_b = this.image()) === null || _b === void 0 ? void 0 : _b.width) !== null && _c !== void 0 ? _c : 0;
	}
	getHeight() {
		var _a, _b, _c;
		return (_c = (_a = this.attrs.height) !== null && _a !== void 0 ? _a : (_b = this.image()) === null || _b === void 0 ? void 0 : _b.height) !== null && _c !== void 0 ? _c : 0;
	}
	static fromURL(url, callback, onError = null) {
		const img = Util.createImageElement();
		img.onload = function() {
			callback(new Image({ image: img }));
		};
		img.onerror = onError;
		img.crossOrigin = "Anonymous";
		img.src = url;
	}
};
Image.prototype.className = "Image";
Image.prototype._attrsAffectingSize = ["image"];
_registerNode(Image);
Factory.addGetterSetter(Image, "cornerRadius", 0, getNumberOrArrayOfNumbersValidator(4));
Factory.addGetterSetter(Image, "image");
Factory.addComponentsGetterSetter(Image, "crop", [
	"x",
	"y",
	"width",
	"height"
]);
Factory.addGetterSetter(Image, "cropX", 0, getNumberValidator());
Factory.addGetterSetter(Image, "cropY", 0, getNumberValidator());
Factory.addGetterSetter(Image, "cropWidth", 0, getNumberValidator());
Factory.addGetterSetter(Image, "cropHeight", 0, getNumberValidator());
var ATTR_CHANGE_LIST$2 = [
	"fontFamily",
	"fontSize",
	"fontStyle",
	"padding",
	"lineHeight",
	"text",
	"width",
	"height",
	"pointerDirection",
	"pointerWidth",
	"pointerHeight"
], CHANGE_KONVA$1 = "Change.konva", NONE$1 = "none", UP = "up", RIGHT$1 = "right", DOWN = "down", LEFT$1 = "left", attrChangeListLen$1 = ATTR_CHANGE_LIST$2.length;
var Label = class extends Group {
	constructor(config) {
		super(config);
		this.on("add.konva", function(evt) {
			this._addListeners(evt.child);
			this._sync();
		});
	}
	getText() {
		return this.find("Text")[0];
	}
	getTag() {
		return this.find("Tag")[0];
	}
	_addListeners(text) {
		let that = this, n;
		const func = function() {
			that._sync();
		};
		for (n = 0; n < attrChangeListLen$1; n++) text.on(ATTR_CHANGE_LIST$2[n] + CHANGE_KONVA$1, func);
	}
	getWidth() {
		return this.getText().width();
	}
	getHeight() {
		return this.getText().height();
	}
	_sync() {
		let text = this.getText(), tag = this.getTag(), width, height, pointerDirection, pointerWidth, x, y, pointerHeight;
		if (text && tag) {
			width = text.width();
			height = text.height();
			pointerDirection = tag.pointerDirection();
			pointerWidth = tag.pointerWidth();
			pointerHeight = tag.pointerHeight();
			x = 0;
			y = 0;
			switch (pointerDirection) {
				case UP:
					x = width / 2;
					y = -1 * pointerHeight;
					break;
				case RIGHT$1:
					x = width + pointerWidth;
					y = height / 2;
					break;
				case DOWN:
					x = width / 2;
					y = height + pointerHeight;
					break;
				case LEFT$1:
					x = -1 * pointerWidth;
					y = height / 2;
					break;
			}
			tag.setAttrs({
				x: -1 * x,
				y: -1 * y,
				width,
				height
			});
			text.setAttrs({
				x: -1 * x,
				y: -1 * y
			});
		}
	}
};
Label.prototype.className = "Label";
_registerNode(Label);
var Tag = class extends Shape {
	_sceneFunc(context) {
		const width = this.width(), height = this.height(), pointerDirection = this.pointerDirection(), pointerWidth = this.pointerWidth(), pointerHeight = this.pointerHeight(), cornerRadius = this.cornerRadius();
		let topLeft = 0;
		let topRight = 0;
		let bottomLeft = 0;
		let bottomRight = 0;
		if (typeof cornerRadius === "number") topLeft = topRight = bottomLeft = bottomRight = Math.min(cornerRadius, width / 2, height / 2);
		else {
			topLeft = Math.min(cornerRadius[0] || 0, width / 2, height / 2);
			topRight = Math.min(cornerRadius[1] || 0, width / 2, height / 2);
			bottomRight = Math.min(cornerRadius[2] || 0, width / 2, height / 2);
			bottomLeft = Math.min(cornerRadius[3] || 0, width / 2, height / 2);
		}
		context.beginPath();
		context.moveTo(topLeft, 0);
		if (pointerDirection === UP) {
			context.lineTo((width - pointerWidth) / 2, 0);
			context.lineTo(width / 2, -1 * pointerHeight);
			context.lineTo((width + pointerWidth) / 2, 0);
		}
		context.lineTo(width - topRight, 0);
		context.arc(width - topRight, topRight, topRight, Math.PI * 3 / 2, 0, false);
		if (pointerDirection === RIGHT$1) {
			context.lineTo(width, (height - pointerHeight) / 2);
			context.lineTo(width + pointerWidth, height / 2);
			context.lineTo(width, (height + pointerHeight) / 2);
		}
		context.lineTo(width, height - bottomRight);
		context.arc(width - bottomRight, height - bottomRight, bottomRight, 0, Math.PI / 2, false);
		if (pointerDirection === DOWN) {
			context.lineTo((width + pointerWidth) / 2, height);
			context.lineTo(width / 2, height + pointerHeight);
			context.lineTo((width - pointerWidth) / 2, height);
		}
		context.lineTo(bottomLeft, height);
		context.arc(bottomLeft, height - bottomLeft, bottomLeft, Math.PI / 2, Math.PI, false);
		if (pointerDirection === LEFT$1) {
			context.lineTo(0, (height + pointerHeight) / 2);
			context.lineTo(-1 * pointerWidth, height / 2);
			context.lineTo(0, (height - pointerHeight) / 2);
		}
		context.lineTo(0, topLeft);
		context.arc(topLeft, topLeft, topLeft, Math.PI, Math.PI * 3 / 2, false);
		context.closePath();
		context.fillStrokeShape(this);
	}
	getSelfRect() {
		let x = 0, y = 0, pointerWidth = this.pointerWidth(), pointerHeight = this.pointerHeight(), direction = this.pointerDirection(), width = this.width(), height = this.height();
		if (direction === UP) {
			y -= pointerHeight;
			height += pointerHeight;
		} else if (direction === DOWN) height += pointerHeight;
		else if (direction === LEFT$1) {
			x -= pointerWidth * 1.5;
			width += pointerWidth;
		} else if (direction === RIGHT$1) width += pointerWidth * 1.5;
		return {
			x,
			y,
			width,
			height
		};
	}
};
Tag.prototype.className = "Tag";
_registerNode(Tag);
Factory.addGetterSetter(Tag, "pointerDirection", NONE$1);
Factory.addGetterSetter(Tag, "pointerWidth", 0, getNumberValidator());
Factory.addGetterSetter(Tag, "pointerHeight", 0, getNumberValidator());
Factory.addGetterSetter(Tag, "cornerRadius", 0, getNumberOrArrayOfNumbersValidator(4));
var Rect = class extends Shape {
	_sceneFunc(context) {
		const cornerRadius = this.cornerRadius(), width = this.width(), height = this.height();
		context.beginPath();
		if (!cornerRadius) context.rect(0, 0, width, height);
		else Util.drawRoundedRectPath(context, width, height, cornerRadius);
		context.closePath();
		context.fillStrokeShape(this);
	}
};
Rect.prototype.className = "Rect";
_registerNode(Rect);
Factory.addGetterSetter(Rect, "cornerRadius", 0, getNumberOrArrayOfNumbersValidator(4));
var RegularPolygon = class extends Shape {
	_sceneFunc(context) {
		const points = this._getPoints(), radius = this.radius(), sides = this.sides(), cornerRadius = this.cornerRadius();
		context.beginPath();
		if (!cornerRadius) {
			context.moveTo(points[0].x, points[0].y);
			for (let n = 1; n < points.length; n++) context.lineTo(points[n].x, points[n].y);
		} else Util.drawRoundedPolygonPath(context, points, sides, radius, cornerRadius);
		context.closePath();
		context.fillStrokeShape(this);
	}
	_getPoints() {
		const sides = this.attrs.sides;
		const radius = this.attrs.radius || 0;
		const points = [];
		for (let n = 0; n < sides; n++) points.push({
			x: radius * Math.sin(n * 2 * Math.PI / sides),
			y: -1 * radius * Math.cos(n * 2 * Math.PI / sides)
		});
		return points;
	}
	getSelfRect() {
		const points = this._getPoints();
		let minX = points[0].x;
		let maxX = points[0].x;
		let minY = points[0].y;
		let maxY = points[0].y;
		points.forEach((point) => {
			minX = Math.min(minX, point.x);
			maxX = Math.max(maxX, point.x);
			minY = Math.min(minY, point.y);
			maxY = Math.max(maxY, point.y);
		});
		return {
			x: minX,
			y: minY,
			width: maxX - minX,
			height: maxY - minY
		};
	}
	getWidth() {
		return this.radius() * 2;
	}
	getHeight() {
		return this.radius() * 2;
	}
	setWidth(width) {
		this.radius(width / 2);
	}
	setHeight(height) {
		this.radius(height / 2);
	}
};
RegularPolygon.prototype.className = "RegularPolygon";
RegularPolygon.prototype._centroid = true;
RegularPolygon.prototype._attrsAffectingSize = ["radius"];
_registerNode(RegularPolygon);
Factory.addGetterSetter(RegularPolygon, "radius", 0, getNumberValidator());
Factory.addGetterSetter(RegularPolygon, "sides", 0, getNumberValidator());
Factory.addGetterSetter(RegularPolygon, "cornerRadius", 0, getNumberOrArrayOfNumbersValidator(4));
var PIx2 = Math.PI * 2;
var Ring = class extends Shape {
	_sceneFunc(context) {
		context.beginPath();
		context.arc(0, 0, this.innerRadius(), 0, PIx2, false);
		context.moveTo(this.outerRadius(), 0);
		context.arc(0, 0, this.outerRadius(), PIx2, 0, true);
		context.closePath();
		context.fillStrokeShape(this);
	}
	getWidth() {
		return this.outerRadius() * 2;
	}
	getHeight() {
		return this.outerRadius() * 2;
	}
	setWidth(width) {
		this.outerRadius(width / 2);
	}
	setHeight(height) {
		this.outerRadius(height / 2);
	}
};
Ring.prototype.className = "Ring";
Ring.prototype._centroid = true;
Ring.prototype._attrsAffectingSize = ["innerRadius", "outerRadius"];
_registerNode(Ring);
Factory.addGetterSetter(Ring, "innerRadius", 0, getNumberValidator());
Factory.addGetterSetter(Ring, "outerRadius", 0, getNumberValidator());
var Sprite = class extends Shape {
	constructor(config) {
		super(config);
		this._updated = true;
		this.anim = new Animation(() => {
			const updated = this._updated;
			this._updated = false;
			return updated;
		});
		this.on("animationChange.konva", function() {
			this.frameIndex(0);
		});
		this.on("frameIndexChange.konva", function() {
			this._updated = true;
		});
		this.on("frameRateChange.konva", function() {
			if (!this.anim.isRunning()) return;
			clearInterval(this.interval);
			this._setInterval();
		});
	}
	_sceneFunc(context) {
		const anim = this.animation(), index = this.frameIndex(), ix4 = index * 4, set$1 = this.animations()[anim], offsets = this.frameOffsets(), x = set$1[ix4 + 0], y = set$1[ix4 + 1], width = set$1[ix4 + 2], height = set$1[ix4 + 3], image = this.image();
		if (this.hasFill() || this.hasStroke()) {
			context.beginPath();
			context.rect(0, 0, width, height);
			context.closePath();
			context.fillStrokeShape(this);
		}
		if (image) if (offsets) {
			const offset = offsets[anim], ix2 = index * 2;
			context.drawImage(image, x, y, width, height, offset[ix2 + 0], offset[ix2 + 1], width, height);
		} else context.drawImage(image, x, y, width, height, 0, 0, width, height);
	}
	_hitFunc(context) {
		const anim = this.animation(), index = this.frameIndex(), ix4 = index * 4, set$1 = this.animations()[anim], offsets = this.frameOffsets(), width = set$1[ix4 + 2], height = set$1[ix4 + 3];
		context.beginPath();
		if (offsets) {
			const offset = offsets[anim];
			const ix2 = index * 2;
			context.rect(offset[ix2 + 0], offset[ix2 + 1], width, height);
		} else context.rect(0, 0, width, height);
		context.closePath();
		context.fillShape(this);
	}
	_useBufferCanvas() {
		return super._useBufferCanvas(true);
	}
	_setInterval() {
		const that = this;
		this.interval = setInterval(function() {
			that._updateIndex();
		}, 1e3 / this.frameRate());
	}
	start() {
		if (this.isRunning()) return;
		const layer = this.getLayer();
		this.anim.setLayers(layer);
		this._setInterval();
		this.anim.start();
	}
	stop() {
		this.anim.stop();
		clearInterval(this.interval);
	}
	isRunning() {
		return this.anim.isRunning();
	}
	_updateIndex() {
		const index = this.frameIndex(), animation = this.animation();
		if (index < this.animations()[animation].length / 4 - 1) this.frameIndex(index + 1);
		else this.frameIndex(0);
	}
};
Sprite.prototype.className = "Sprite";
_registerNode(Sprite);
Factory.addGetterSetter(Sprite, "animation");
Factory.addGetterSetter(Sprite, "animations");
Factory.addGetterSetter(Sprite, "frameOffsets");
Factory.addGetterSetter(Sprite, "image");
Factory.addGetterSetter(Sprite, "frameIndex", 0, getNumberValidator());
Factory.addGetterSetter(Sprite, "frameRate", 17, getNumberValidator());
Factory.backCompat(Sprite, {
	index: "frameIndex",
	getIndex: "getFrameIndex",
	setIndex: "setFrameIndex"
});
var Star = class extends Shape {
	_sceneFunc(context) {
		const innerRadius = this.innerRadius(), outerRadius = this.outerRadius(), numPoints = this.numPoints();
		context.beginPath();
		context.moveTo(0, 0 - outerRadius);
		for (let n = 1; n < numPoints * 2; n++) {
			const radius = n % 2 === 0 ? outerRadius : innerRadius;
			const x = radius * Math.sin(n * Math.PI / numPoints);
			const y = -1 * radius * Math.cos(n * Math.PI / numPoints);
			context.lineTo(x, y);
		}
		context.closePath();
		context.fillStrokeShape(this);
	}
	getWidth() {
		return this.outerRadius() * 2;
	}
	getHeight() {
		return this.outerRadius() * 2;
	}
	setWidth(width) {
		this.outerRadius(width / 2);
	}
	setHeight(height) {
		this.outerRadius(height / 2);
	}
};
Star.prototype.className = "Star";
Star.prototype._centroid = true;
Star.prototype._attrsAffectingSize = ["innerRadius", "outerRadius"];
_registerNode(Star);
Factory.addGetterSetter(Star, "numPoints", 5, getNumberValidator());
Factory.addGetterSetter(Star, "innerRadius", 0, getNumberValidator());
Factory.addGetterSetter(Star, "outerRadius", 0, getNumberValidator());
function stringToArray(string) {
	return [...string].reduce((acc, char, index, array) => {
		if (/\p{Emoji}/u.test(char)) {
			const nextChar = array[index + 1];
			if (nextChar && /\p{Emoji_Modifier}|\u200D/u.test(nextChar)) {
				acc.push(char + nextChar);
				array[index + 1] = "";
			} else acc.push(char);
		} else if (/\p{Regional_Indicator}{2}/u.test(char + (array[index + 1] || ""))) acc.push(char + array[index + 1]);
		else if (index > 0 && /\p{Mn}|\p{Me}|\p{Mc}/u.test(char)) acc[acc.length - 1] += char;
		else if (char) acc.push(char);
		return acc;
	}, []);
}
var AUTO = "auto", CENTER = "center", INHERIT = "inherit", JUSTIFY = "justify", CHANGE_KONVA = "Change.konva", CONTEXT_2D = "2d", DASH = "-", LEFT = "left", TEXT = "text", TEXT_UPPER = "Text", TOP = "top", BOTTOM = "bottom", MIDDLE = "middle", NORMAL$1 = "normal", PX_SPACE = "px ", SPACE = " ", RIGHT = "right", RTL = "rtl", WORD = "word", CHAR = "char", NONE = "none", ELLIPSIS = "…", ATTR_CHANGE_LIST$1 = [
	"direction",
	"fontFamily",
	"fontSize",
	"fontStyle",
	"fontVariant",
	"padding",
	"align",
	"verticalAlign",
	"lineHeight",
	"text",
	"width",
	"height",
	"wrap",
	"ellipsis",
	"letterSpacing"
], attrChangeListLen = ATTR_CHANGE_LIST$1.length;
function normalizeFontFamily(fontFamily) {
	return fontFamily.split(",").map((family) => {
		family = family.trim();
		const hasSpace = family.indexOf(" ") >= 0;
		const hasQuotes = family.indexOf("\"") >= 0 || family.indexOf("'") >= 0;
		if (hasSpace && !hasQuotes) family = `"${family}"`;
		return family;
	}).join(", ");
}
var dummyContext;
function getDummyContext() {
	if (dummyContext) return dummyContext;
	dummyContext = Util.createCanvasElement().getContext(CONTEXT_2D);
	return dummyContext;
}
function _fillFunc$1(context) {
	context.fillText(this._partialText, this._partialTextX, this._partialTextY);
}
function _strokeFunc$1(context) {
	context.setAttr("miterLimit", 2);
	context.strokeText(this._partialText, this._partialTextX, this._partialTextY);
}
function checkDefaultFill(config) {
	config = config || {};
	if (!config.fillLinearGradientColorStops && !config.fillRadialGradientColorStops && !config.fillPatternImage) config.fill = config.fill || "black";
	return config;
}
var Text = class extends Shape {
	constructor(config) {
		super(checkDefaultFill(config));
		this._partialTextX = 0;
		this._partialTextY = 0;
		for (let n = 0; n < attrChangeListLen; n++) this.on(ATTR_CHANGE_LIST$1[n] + CHANGE_KONVA, this._setTextData);
		this._setTextData();
	}
	_sceneFunc(context) {
		var _a, _b;
		const textArr = this.textArr, textArrLen = textArr.length;
		if (!this.text()) return;
		let padding = this.padding(), fontSize = this.fontSize(), lineHeightPx = this.lineHeight() * fontSize, verticalAlign = this.verticalAlign(), direction = this.direction(), alignY = 0, align = this.align(), totalWidth = this.getWidth(), letterSpacing = this.letterSpacing(), charRenderFunc = this.charRenderFunc(), fill = this.fill(), textDecoration = this.textDecoration(), underlineOffset = this.underlineOffset(), shouldUnderline = textDecoration.indexOf("underline") !== -1, shouldLineThrough = textDecoration.indexOf("line-through") !== -1, n;
		direction = direction === INHERIT ? context.direction : direction;
		let translateY = lineHeightPx / 2;
		let baseline = MIDDLE;
		if (!Konva$2.legacyTextRendering) {
			const metrics = this.measureSize("M");
			baseline = "alphabetic";
			translateY = (((_a = metrics.fontBoundingBoxAscent) !== null && _a !== void 0 ? _a : metrics.actualBoundingBoxAscent) - ((_b = metrics.fontBoundingBoxDescent) !== null && _b !== void 0 ? _b : metrics.actualBoundingBoxDescent)) / 2 + lineHeightPx / 2;
		}
		if (direction === RTL) context.setAttr("direction", direction);
		context.setAttr("font", this._getContextFont());
		context.setAttr("textBaseline", baseline);
		context.setAttr("textAlign", LEFT);
		if (verticalAlign === MIDDLE) alignY = (this.getHeight() - textArrLen * lineHeightPx - padding * 2) / 2;
		else if (verticalAlign === BOTTOM) alignY = this.getHeight() - textArrLen * lineHeightPx - padding * 2;
		context.translate(padding, alignY + padding);
		for (n = 0; n < textArrLen; n++) {
			let lineTranslateX = 0;
			let lineTranslateY = 0;
			const obj = textArr[n], text = obj.text, width = obj.width, lastLine = obj.lastInParagraph;
			context.save();
			if (align === RIGHT) lineTranslateX += totalWidth - width - padding * 2;
			else if (align === CENTER) lineTranslateX += (totalWidth - width - padding * 2) / 2;
			if (shouldUnderline) {
				context.save();
				context.beginPath();
				const yOffset = underlineOffset !== null && underlineOffset !== void 0 ? underlineOffset : !Konva$2.legacyTextRendering ? Math.round(fontSize / 4) : Math.round(fontSize / 2);
				const x = lineTranslateX;
				const y = translateY + lineTranslateY + yOffset;
				context.moveTo(x, y);
				const lineWidth = align === JUSTIFY && !lastLine ? totalWidth - padding * 2 : width;
				context.lineTo(x + Math.round(lineWidth), y);
				context.lineWidth = fontSize / 15;
				context.strokeStyle = this._getLinearGradient() || fill;
				context.stroke();
				context.restore();
			}
			const lineThroughStartX = lineTranslateX;
			if (direction !== RTL && (letterSpacing !== 0 || align === JUSTIFY || charRenderFunc)) {
				const spacesNumber = text.split(" ").length - 1;
				const array = stringToArray(text);
				for (let li = 0; li < array.length; li++) {
					const letter = array[li];
					if (letter === " " && !lastLine && align === JUSTIFY) lineTranslateX += (totalWidth - padding * 2 - width) / spacesNumber;
					this._partialTextX = lineTranslateX;
					this._partialTextY = translateY + lineTranslateY;
					this._partialText = letter;
					if (charRenderFunc) {
						context.save();
						const previousGraphemes = textArr.slice(0, n).reduce((acc, line) => acc + stringToArray(line.text).length, 0);
						charRenderFunc({
							char: letter,
							index: li + previousGraphemes,
							x: lineTranslateX,
							y: translateY + lineTranslateY,
							lineIndex: n,
							column: li,
							isLastInLine: lastLine,
							width: this.measureSize(letter).width,
							context
						});
					}
					context.fillStrokeShape(this);
					if (charRenderFunc) context.restore();
					lineTranslateX += this.measureSize(letter).width + letterSpacing;
				}
			} else {
				if (letterSpacing !== 0) context.setAttr("letterSpacing", `${letterSpacing}px`);
				this._partialTextX = lineTranslateX;
				this._partialTextY = translateY + lineTranslateY;
				this._partialText = text;
				context.fillStrokeShape(this);
			}
			if (shouldLineThrough) {
				context.save();
				context.beginPath();
				const yOffset = !Konva$2.legacyTextRendering ? -Math.round(fontSize / 4) : 0;
				const x = lineThroughStartX;
				context.moveTo(x, translateY + lineTranslateY + yOffset);
				const lineWidth = align === JUSTIFY && !lastLine ? totalWidth - padding * 2 : width;
				context.lineTo(x + Math.round(lineWidth), translateY + lineTranslateY + yOffset);
				context.lineWidth = fontSize / 15;
				context.strokeStyle = this._getLinearGradient() || fill;
				context.stroke();
				context.restore();
			}
			context.restore();
			if (textArrLen > 1) translateY += lineHeightPx;
		}
	}
	_hitFunc(context) {
		const width = this.getWidth(), height = this.getHeight();
		context.beginPath();
		context.rect(0, 0, width, height);
		context.closePath();
		context.fillStrokeShape(this);
	}
	setText(text) {
		const str = Util._isString(text) ? text : text === null || text === void 0 ? "" : text + "";
		this._setAttr(TEXT, str);
		return this;
	}
	getWidth() {
		return this.attrs.width === AUTO || this.attrs.width === void 0 ? this.getTextWidth() + this.padding() * 2 : this.attrs.width;
	}
	getHeight() {
		return this.attrs.height === AUTO || this.attrs.height === void 0 ? this.fontSize() * this.textArr.length * this.lineHeight() + this.padding() * 2 : this.attrs.height;
	}
	getTextWidth() {
		return this.textWidth;
	}
	getTextHeight() {
		Util.warn("text.getTextHeight() method is deprecated. Use text.height() - for full height and text.fontSize() - for one line height.");
		return this.textHeight;
	}
	measureSize(text) {
		var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
		let _context = getDummyContext(), fontSize = this.fontSize(), metrics;
		_context.save();
		_context.font = this._getContextFont();
		metrics = _context.measureText(text);
		_context.restore();
		const scaleFactor = fontSize / 100;
		return {
			actualBoundingBoxAscent: (_a = metrics.actualBoundingBoxAscent) !== null && _a !== void 0 ? _a : 71.58203125 * scaleFactor,
			actualBoundingBoxDescent: (_b = metrics.actualBoundingBoxDescent) !== null && _b !== void 0 ? _b : 0,
			actualBoundingBoxLeft: (_c = metrics.actualBoundingBoxLeft) !== null && _c !== void 0 ? _c : -7.421875 * scaleFactor,
			actualBoundingBoxRight: (_d = metrics.actualBoundingBoxRight) !== null && _d !== void 0 ? _d : 75.732421875 * scaleFactor,
			alphabeticBaseline: (_e = metrics.alphabeticBaseline) !== null && _e !== void 0 ? _e : 0,
			emHeightAscent: (_f = metrics.emHeightAscent) !== null && _f !== void 0 ? _f : 100 * scaleFactor,
			emHeightDescent: (_g = metrics.emHeightDescent) !== null && _g !== void 0 ? _g : -20 * scaleFactor,
			fontBoundingBoxAscent: (_h = metrics.fontBoundingBoxAscent) !== null && _h !== void 0 ? _h : 91 * scaleFactor,
			fontBoundingBoxDescent: (_j = metrics.fontBoundingBoxDescent) !== null && _j !== void 0 ? _j : 21 * scaleFactor,
			hangingBaseline: (_k = metrics.hangingBaseline) !== null && _k !== void 0 ? _k : 72.80000305175781 * scaleFactor,
			ideographicBaseline: (_l = metrics.ideographicBaseline) !== null && _l !== void 0 ? _l : -21 * scaleFactor,
			width: metrics.width,
			height: fontSize
		};
	}
	_getContextFont() {
		return this.fontStyle() + SPACE + this.fontVariant() + SPACE + (this.fontSize() + PX_SPACE) + normalizeFontFamily(this.fontFamily());
	}
	_addTextLine(line) {
		if (this.align() === JUSTIFY) line = line.trim();
		const width = this._getTextWidth(line);
		return this.textArr.push({
			text: line,
			width,
			lastInParagraph: false
		});
	}
	_getTextWidth(text) {
		const letterSpacing = this.letterSpacing();
		const length$1 = text.length;
		return getDummyContext().measureText(text).width + letterSpacing * length$1;
	}
	_setTextData() {
		let lines = this.text().split("\n"), fontSize = +this.fontSize(), textWidth = 0, lineHeightPx = this.lineHeight() * fontSize, width = this.attrs.width, height = this.attrs.height, fixedWidth = width !== AUTO && width !== void 0, fixedHeight = height !== AUTO && height !== void 0, padding = this.padding(), maxWidth = width - padding * 2, maxHeightPx = height - padding * 2, currentHeightPx = 0, wrap = this.wrap(), wrapAtWord = wrap !== CHAR && wrap !== NONE, shouldAddEllipsis = this.ellipsis();
		this.textArr = [];
		getDummyContext().font = this._getContextFont();
		const additionalWidth = shouldAddEllipsis ? this._getTextWidth(ELLIPSIS) : 0;
		for (let i = 0, max = lines.length; i < max; ++i) {
			let line = lines[i];
			let lineWidth = this._getTextWidth(line);
			if (fixedWidth && lineWidth > maxWidth) while (line.length > 0) {
				let low = 0, high = stringToArray(line).length, match = "", matchWidth = 0;
				while (low < high) {
					const mid = low + high >>> 1, substr = stringToArray(line).slice(0, mid + 1).join(""), substrWidth = this._getTextWidth(substr);
					if ((shouldAddEllipsis && fixedHeight && currentHeightPx + lineHeightPx > maxHeightPx ? substrWidth + additionalWidth : substrWidth) <= maxWidth) {
						low = mid + 1;
						match = substr;
						matchWidth = substrWidth;
					} else high = mid;
				}
				if (match) {
					if (wrapAtWord) {
						const lineArray = stringToArray(line);
						const matchArray = stringToArray(match);
						const nextChar = lineArray[matchArray.length];
						const nextIsSpaceOrDash = nextChar === SPACE || nextChar === DASH;
						let wrapIndex;
						if (nextIsSpaceOrDash && matchWidth <= maxWidth) wrapIndex = matchArray.length;
						else {
							const lastSpaceIndex = matchArray.lastIndexOf(SPACE);
							const lastDashIndex = matchArray.lastIndexOf(DASH);
							wrapIndex = Math.max(lastSpaceIndex, lastDashIndex) + 1;
						}
						if (wrapIndex > 0) {
							low = wrapIndex;
							match = lineArray.slice(0, low).join("");
							matchWidth = this._getTextWidth(match);
						}
					}
					match = match.trimRight();
					this._addTextLine(match);
					textWidth = Math.max(textWidth, matchWidth);
					currentHeightPx += lineHeightPx;
					if (this._shouldHandleEllipsis(currentHeightPx)) {
						this._tryToAddEllipsisToLastLine();
						break;
					}
					line = stringToArray(line).slice(low).join("").trimLeft();
					if (line.length > 0) {
						lineWidth = this._getTextWidth(line);
						if (lineWidth <= maxWidth) {
							this._addTextLine(line);
							currentHeightPx += lineHeightPx;
							textWidth = Math.max(textWidth, lineWidth);
							break;
						}
					}
				} else break;
			}
			else {
				this._addTextLine(line);
				currentHeightPx += lineHeightPx;
				textWidth = Math.max(textWidth, lineWidth);
				if (this._shouldHandleEllipsis(currentHeightPx) && i < max - 1) this._tryToAddEllipsisToLastLine();
			}
			if (this.textArr[this.textArr.length - 1]) this.textArr[this.textArr.length - 1].lastInParagraph = true;
			if (fixedHeight && currentHeightPx + lineHeightPx > maxHeightPx) break;
		}
		this.textHeight = fontSize;
		this.textWidth = textWidth;
	}
	_shouldHandleEllipsis(currentHeightPx) {
		const fontSize = +this.fontSize(), lineHeightPx = this.lineHeight() * fontSize, height = this.attrs.height, fixedHeight = height !== AUTO && height !== void 0, maxHeightPx = height - this.padding() * 2;
		return !(this.wrap() !== NONE) || fixedHeight && currentHeightPx + lineHeightPx > maxHeightPx;
	}
	_tryToAddEllipsisToLastLine() {
		const width = this.attrs.width, fixedWidth = width !== AUTO && width !== void 0, maxWidth = width - this.padding() * 2, shouldAddEllipsis = this.ellipsis();
		const lastLine = this.textArr[this.textArr.length - 1];
		if (!lastLine || !shouldAddEllipsis) return;
		if (fixedWidth) {
			if (!(this._getTextWidth(lastLine.text + ELLIPSIS) < maxWidth)) lastLine.text = lastLine.text.slice(0, lastLine.text.length - 3);
		}
		this.textArr.splice(this.textArr.length - 1, 1);
		this._addTextLine(lastLine.text + ELLIPSIS);
	}
	getStrokeScaleEnabled() {
		return true;
	}
	_useBufferCanvas() {
		const hasLine = this.textDecoration().indexOf("underline") !== -1 || this.textDecoration().indexOf("line-through") !== -1;
		const hasShadow = this.hasShadow();
		if (hasLine && hasShadow) return true;
		return super._useBufferCanvas();
	}
};
Text.prototype._fillFunc = _fillFunc$1;
Text.prototype._strokeFunc = _strokeFunc$1;
Text.prototype.className = TEXT_UPPER;
Text.prototype._attrsAffectingSize = [
	"text",
	"fontSize",
	"padding",
	"wrap",
	"lineHeight",
	"letterSpacing"
];
_registerNode(Text);
Factory.overWriteSetter(Text, "width", getNumberOrAutoValidator());
Factory.overWriteSetter(Text, "height", getNumberOrAutoValidator());
Factory.addGetterSetter(Text, "direction", INHERIT);
Factory.addGetterSetter(Text, "fontFamily", "Arial");
Factory.addGetterSetter(Text, "fontSize", 12, getNumberValidator());
Factory.addGetterSetter(Text, "fontStyle", NORMAL$1);
Factory.addGetterSetter(Text, "fontVariant", NORMAL$1);
Factory.addGetterSetter(Text, "padding", 0, getNumberValidator());
Factory.addGetterSetter(Text, "align", LEFT);
Factory.addGetterSetter(Text, "verticalAlign", TOP);
Factory.addGetterSetter(Text, "lineHeight", 1, getNumberValidator());
Factory.addGetterSetter(Text, "wrap", WORD);
Factory.addGetterSetter(Text, "ellipsis", false, getBooleanValidator());
Factory.addGetterSetter(Text, "letterSpacing", 0, getNumberValidator());
Factory.addGetterSetter(Text, "text", "", getStringValidator());
Factory.addGetterSetter(Text, "textDecoration", "");
Factory.addGetterSetter(Text, "underlineOffset", void 0, getNumberValidator());
Factory.addGetterSetter(Text, "charRenderFunc", void 0);
var EMPTY_STRING = "", NORMAL = "normal";
function _fillFunc(context) {
	context.fillText(this.partialText, 0, 0);
}
function _strokeFunc(context) {
	context.strokeText(this.partialText, 0, 0);
}
var TextPath = class extends Shape {
	constructor(config) {
		super(config);
		this.dummyCanvas = Util.createCanvasElement();
		this.dataArray = [];
		this._readDataAttribute();
		this.on("dataChange.konva", function() {
			this._readDataAttribute();
			this._setTextData();
		});
		this.on("textChange.konva alignChange.konva letterSpacingChange.konva kerningFuncChange.konva fontSizeChange.konva fontFamilyChange.konva", this._setTextData);
		this._setTextData();
	}
	_getTextPathLength() {
		return Path.getPathLength(this.dataArray);
	}
	_getPointAtLength(length$1) {
		if (!this.attrs.data) return null;
		if (length$1 > this.pathLength) return null;
		return Path.getPointAtLengthOfDataArray(length$1, this.dataArray);
	}
	_readDataAttribute() {
		this.dataArray = Path.parsePathData(this.attrs.data);
		this.pathLength = this._getTextPathLength();
	}
	_sceneFunc(context) {
		context.setAttr("font", this._getContextFont());
		context.setAttr("textBaseline", this.textBaseline());
		context.setAttr("textAlign", "left");
		context.save();
		const textDecoration = this.textDecoration();
		const fill = this.fill();
		const fontSize = this.fontSize();
		const glyphInfo = this.glyphInfo;
		const hasUnderline = textDecoration.indexOf("underline") !== -1;
		const hasLineThrough = textDecoration.indexOf("line-through") !== -1;
		if (hasUnderline) context.beginPath();
		for (let i = 0; i < glyphInfo.length; i++) {
			context.save();
			const p0 = glyphInfo[i].p0;
			context.translate(p0.x, p0.y);
			context.rotate(glyphInfo[i].rotation);
			this.partialText = glyphInfo[i].text;
			context.fillStrokeShape(this);
			if (hasUnderline) {
				if (i === 0) context.moveTo(0, fontSize / 2 + 1);
				context.lineTo(glyphInfo[i].width, fontSize / 2 + 1);
			}
			context.restore();
		}
		if (hasUnderline) {
			context.strokeStyle = fill;
			context.lineWidth = fontSize / 20;
			context.stroke();
		}
		if (hasLineThrough) {
			context.beginPath();
			for (let i = 0; i < glyphInfo.length; i++) {
				context.save();
				const p0 = glyphInfo[i].p0;
				context.translate(p0.x, p0.y);
				context.rotate(glyphInfo[i].rotation);
				if (i === 0) context.moveTo(0, 0);
				context.lineTo(glyphInfo[i].width, 0);
				context.restore();
			}
			context.strokeStyle = fill;
			context.lineWidth = fontSize / 20;
			context.stroke();
		}
		context.restore();
	}
	_hitFunc(context) {
		context.beginPath();
		const glyphInfo = this.glyphInfo;
		if (glyphInfo.length >= 1) {
			const p0 = glyphInfo[0].p0;
			context.moveTo(p0.x, p0.y);
		}
		for (let i = 0; i < glyphInfo.length; i++) {
			const p1 = glyphInfo[i].p1;
			context.lineTo(p1.x, p1.y);
		}
		context.setAttr("lineWidth", this.fontSize());
		context.setAttr("strokeStyle", this.colorKey);
		context.stroke();
	}
	getTextWidth() {
		return this.textWidth;
	}
	getTextHeight() {
		Util.warn("text.getTextHeight() method is deprecated. Use text.height() - for full height and text.fontSize() - for one line height.");
		return this.textHeight;
	}
	setText(text) {
		return Text.prototype.setText.call(this, text);
	}
	_getContextFont() {
		return Text.prototype._getContextFont.call(this);
	}
	_getTextSize(text) {
		const _context = this.dummyCanvas.getContext("2d");
		_context.save();
		_context.font = this._getContextFont();
		const metrics = _context.measureText(text);
		_context.restore();
		return {
			width: metrics.width,
			height: parseInt(`${this.fontSize()}`, 10)
		};
	}
	_setTextData() {
		const charArr = stringToArray(this.text());
		const chars = [];
		let width = 0;
		for (let i = 0; i < charArr.length; i++) {
			chars.push({
				char: charArr[i],
				width: this._getTextSize(charArr[i]).width
			});
			width += chars[i].width;
		}
		const { height } = this._getTextSize(this.attrs.text);
		this.textWidth = width;
		this.textHeight = height;
		this.glyphInfo = [];
		if (!this.attrs.data) return null;
		const letterSpacing = this.letterSpacing();
		const align = this.align();
		const kerningFunc = this.kerningFunc();
		const textWidth = Math.max(this.textWidth + ((this.attrs.text || "").length - 1) * letterSpacing, 0);
		let offset = 0;
		if (align === "center") offset = Math.max(0, this.pathLength / 2 - textWidth / 2);
		if (align === "right") offset = Math.max(0, this.pathLength - textWidth);
		let offsetToGlyph = offset;
		for (let i = 0; i < chars.length; i++) {
			const charStartPoint = this._getPointAtLength(offsetToGlyph);
			if (!charStartPoint) return;
			const char = chars[i].char;
			let glyphWidth = chars[i].width + letterSpacing;
			if (char === " " && align === "justify") {
				const numberOfSpaces = this.text().split(" ").length - 1;
				glyphWidth += (this.pathLength - textWidth) / numberOfSpaces;
			}
			const charEndPoint = this._getPointAtLength(offsetToGlyph + glyphWidth);
			if (!charEndPoint) return;
			const width$1 = Path.getLineLength(charStartPoint.x, charStartPoint.y, charEndPoint.x, charEndPoint.y);
			let kern = 0;
			if (kerningFunc) try {
				kern = kerningFunc(chars[i - 1].char, char) * this.fontSize();
			} catch (e) {
				kern = 0;
			}
			charStartPoint.x += kern;
			charEndPoint.x += kern;
			this.textWidth += kern;
			const midpoint = Path.getPointOnLine(kern + width$1 / 2, charStartPoint.x, charStartPoint.y, charEndPoint.x, charEndPoint.y);
			const rotation = Math.atan2(charEndPoint.y - charStartPoint.y, charEndPoint.x - charStartPoint.x);
			this.glyphInfo.push({
				transposeX: midpoint.x,
				transposeY: midpoint.y,
				text: charArr[i],
				rotation,
				p0: charStartPoint,
				p1: charEndPoint,
				width: width$1
			});
			offsetToGlyph += glyphWidth;
		}
	}
	getSelfRect() {
		if (!this.glyphInfo.length) return {
			x: 0,
			y: 0,
			width: 0,
			height: 0
		};
		const points = [];
		this.glyphInfo.forEach(function(info) {
			points.push(info.p0.x);
			points.push(info.p0.y);
			points.push(info.p1.x);
			points.push(info.p1.y);
		});
		let minX = points[0] || 0;
		let maxX = points[0] || 0;
		let minY = points[1] || 0;
		let maxY = points[1] || 0;
		let x, y;
		for (let i = 0; i < points.length / 2; i++) {
			x = points[i * 2];
			y = points[i * 2 + 1];
			minX = Math.min(minX, x);
			maxX = Math.max(maxX, x);
			minY = Math.min(minY, y);
			maxY = Math.max(maxY, y);
		}
		const fontSize = this.fontSize();
		return {
			x: minX - fontSize / 2,
			y: minY - fontSize / 2,
			width: maxX - minX + fontSize,
			height: maxY - minY + fontSize
		};
	}
	destroy() {
		Util.releaseCanvas(this.dummyCanvas);
		return super.destroy();
	}
};
TextPath.prototype._fillFunc = _fillFunc;
TextPath.prototype._strokeFunc = _strokeFunc;
TextPath.prototype._fillFuncHit = _fillFunc;
TextPath.prototype._strokeFuncHit = _strokeFunc;
TextPath.prototype.className = "TextPath";
TextPath.prototype._attrsAffectingSize = [
	"text",
	"fontSize",
	"data"
];
_registerNode(TextPath);
Factory.addGetterSetter(TextPath, "data");
Factory.addGetterSetter(TextPath, "fontFamily", "Arial");
Factory.addGetterSetter(TextPath, "fontSize", 12, getNumberValidator());
Factory.addGetterSetter(TextPath, "fontStyle", NORMAL);
Factory.addGetterSetter(TextPath, "align", "left");
Factory.addGetterSetter(TextPath, "letterSpacing", 0, getNumberValidator());
Factory.addGetterSetter(TextPath, "textBaseline", "middle");
Factory.addGetterSetter(TextPath, "fontVariant", NORMAL);
Factory.addGetterSetter(TextPath, "text", EMPTY_STRING);
Factory.addGetterSetter(TextPath, "textDecoration", "");
Factory.addGetterSetter(TextPath, "kerningFunc", void 0);
var EVENTS_NAME = "tr-konva";
var ATTR_CHANGE_LIST = [
	"resizeEnabledChange",
	"rotateAnchorOffsetChange",
	"rotateAnchorAngleChange",
	"rotateEnabledChange",
	"enabledAnchorsChange",
	"anchorSizeChange",
	"borderEnabledChange",
	"borderStrokeChange",
	"borderStrokeWidthChange",
	"borderDashChange",
	"anchorStrokeChange",
	"anchorStrokeWidthChange",
	"anchorFillChange",
	"anchorCornerRadiusChange",
	"ignoreStrokeChange",
	"anchorStyleFuncChange"
].map((e) => e + `.${EVENTS_NAME}`).join(" ");
var NODES_RECT = "nodesRect";
var TRANSFORM_CHANGE_STR = [
	"widthChange",
	"heightChange",
	"scaleXChange",
	"scaleYChange",
	"skewXChange",
	"skewYChange",
	"rotationChange",
	"offsetXChange",
	"offsetYChange",
	"transformsEnabledChange",
	"strokeWidthChange",
	"draggableChange"
];
var ANGLES = {
	"top-left": -45,
	"top-center": 0,
	"top-right": 45,
	"middle-right": -90,
	"middle-left": 90,
	"bottom-left": -135,
	"bottom-center": 180,
	"bottom-right": 135
};
var TOUCH_DEVICE = "ontouchstart" in Konva$2._global;
function getCursor(anchorName, rad, rotateCursor) {
	if (anchorName === "rotater") return rotateCursor;
	rad += Util.degToRad(ANGLES[anchorName] || 0);
	const angle = (Util.radToDeg(rad) % 360 + 360) % 360;
	if (Util._inRange(angle, 337.5, 360) || Util._inRange(angle, 0, 22.5)) return "ns-resize";
	else if (Util._inRange(angle, 22.5, 67.5)) return "nesw-resize";
	else if (Util._inRange(angle, 67.5, 112.5)) return "ew-resize";
	else if (Util._inRange(angle, 112.5, 157.5)) return "nwse-resize";
	else if (Util._inRange(angle, 157.5, 202.5)) return "ns-resize";
	else if (Util._inRange(angle, 202.5, 247.5)) return "nesw-resize";
	else if (Util._inRange(angle, 247.5, 292.5)) return "ew-resize";
	else if (Util._inRange(angle, 292.5, 337.5)) return "nwse-resize";
	else {
		Util.error("Transformer has unknown angle for cursor detection: " + angle);
		return "pointer";
	}
}
var ANCHORS_NAMES = [
	"top-left",
	"top-center",
	"top-right",
	"middle-right",
	"middle-left",
	"bottom-left",
	"bottom-center",
	"bottom-right"
];
var MAX_SAFE_INTEGER = 1e8;
function getCenter(shape) {
	return {
		x: shape.x + shape.width / 2 * Math.cos(shape.rotation) + shape.height / 2 * Math.sin(-shape.rotation),
		y: shape.y + shape.height / 2 * Math.cos(shape.rotation) + shape.width / 2 * Math.sin(shape.rotation)
	};
}
function rotateAroundPoint(shape, angleRad, point) {
	const x = point.x + (shape.x - point.x) * Math.cos(angleRad) - (shape.y - point.y) * Math.sin(angleRad);
	const y = point.y + (shape.x - point.x) * Math.sin(angleRad) + (shape.y - point.y) * Math.cos(angleRad);
	return {
		...shape,
		rotation: shape.rotation + angleRad,
		x,
		y
	};
}
function rotateAroundCenter(shape, deltaRad) {
	return rotateAroundPoint(shape, deltaRad, getCenter(shape));
}
function getSnap(snaps, newRotationRad, tol) {
	let snapped = newRotationRad;
	for (let i = 0; i < snaps.length; i++) {
		const angle = Konva$2.getAngle(snaps[i]);
		const absDiff = Math.abs(angle - newRotationRad) % (Math.PI * 2);
		if (Math.min(absDiff, Math.PI * 2 - absDiff) < tol) snapped = angle;
	}
	return snapped;
}
var activeTransformersCount = 0;
var Transformer = class extends Group {
	constructor(config) {
		super(config);
		this._movingAnchorName = null;
		this._transforming = false;
		this._createElements();
		this._handleMouseMove = this._handleMouseMove.bind(this);
		this._handleMouseUp = this._handleMouseUp.bind(this);
		this.update = this.update.bind(this);
		this.on(ATTR_CHANGE_LIST, this.update);
		if (this.getNode()) this.update();
	}
	attachTo(node) {
		this.setNode(node);
		return this;
	}
	setNode(node) {
		Util.warn("tr.setNode(shape), tr.node(shape) and tr.attachTo(shape) methods are deprecated. Please use tr.nodes(nodesArray) instead.");
		return this.setNodes([node]);
	}
	getNode() {
		return this._nodes && this._nodes[0];
	}
	_getEventNamespace() {
		return EVENTS_NAME + this._id;
	}
	setNodes(nodes = []) {
		if (this._nodes && this._nodes.length) this.detach();
		this._nodes = nodes = nodes.filter((node) => {
			if (node.isAncestorOf(this)) {
				Util.error("Konva.Transformer cannot be an a child of the node you are trying to attach");
				return false;
			}
			return true;
		});
		if (nodes.length === 1 && this.useSingleNodeRotation()) this.rotation(nodes[0].getAbsoluteRotation());
		else this.rotation(0);
		this._nodes.forEach((node) => {
			const onChange$1 = () => {
				if (this.nodes().length === 1 && this.useSingleNodeRotation()) this.rotation(this.nodes()[0].getAbsoluteRotation());
				this._resetTransformCache();
				if (!this._transforming && !this.isDragging()) this.update();
			};
			if (node._attrsAffectingSize.length) {
				const additionalEvents = node._attrsAffectingSize.map((prop) => prop + "Change." + this._getEventNamespace()).join(" ");
				node.on(additionalEvents, onChange$1);
			}
			node.on(TRANSFORM_CHANGE_STR.map((e) => e + `.${this._getEventNamespace()}`).join(" "), onChange$1);
			node.on(`absoluteTransformChange.${this._getEventNamespace()}`, onChange$1);
			this._proxyDrag(node);
		});
		this._resetTransformCache();
		if (!!this.findOne(".top-left")) this.update();
		return this;
	}
	_proxyDrag(node) {
		let lastPos;
		node.on(`dragstart.${this._getEventNamespace()}`, (e) => {
			lastPos = node.getAbsolutePosition();
			if (!this.isDragging() && node !== this.findOne(".back")) this.startDrag(e, false);
		});
		node.on(`dragmove.${this._getEventNamespace()}`, (e) => {
			if (!lastPos) return;
			const abs = node.getAbsolutePosition();
			const dx = abs.x - lastPos.x;
			const dy = abs.y - lastPos.y;
			this.nodes().forEach((otherNode) => {
				if (otherNode === node) return;
				if (otherNode.isDragging()) return;
				const otherAbs = otherNode.getAbsolutePosition();
				otherNode.setAbsolutePosition({
					x: otherAbs.x + dx,
					y: otherAbs.y + dy
				});
				otherNode.startDrag(e);
			});
			lastPos = null;
		});
	}
	getNodes() {
		return this._nodes || [];
	}
	getActiveAnchor() {
		return this._movingAnchorName;
	}
	detach() {
		if (this._nodes) this._nodes.forEach((node) => {
			node.off("." + this._getEventNamespace());
		});
		this._nodes = [];
		this._resetTransformCache();
	}
	_resetTransformCache() {
		this._clearCache(NODES_RECT);
		this._clearCache("transform");
		this._clearSelfAndDescendantCache("absoluteTransform");
	}
	_getNodeRect() {
		return this._getCache(NODES_RECT, this.__getNodeRect);
	}
	__getNodeShape(node, rot = this.rotation(), relative) {
		const rect = node.getClientRect({
			skipTransform: true,
			skipShadow: true,
			skipStroke: this.ignoreStroke()
		});
		const absScale = node.getAbsoluteScale(relative);
		const absPos = node.getAbsolutePosition(relative);
		const dx = rect.x * absScale.x - node.offsetX() * absScale.x;
		const dy = rect.y * absScale.y - node.offsetY() * absScale.y;
		const rotation = (Konva$2.getAngle(node.getAbsoluteRotation()) + Math.PI * 2) % (Math.PI * 2);
		return rotateAroundPoint({
			x: absPos.x + dx * Math.cos(rotation) + dy * Math.sin(-rotation),
			y: absPos.y + dy * Math.cos(rotation) + dx * Math.sin(rotation),
			width: rect.width * absScale.x,
			height: rect.height * absScale.y,
			rotation
		}, -Konva$2.getAngle(rot), {
			x: 0,
			y: 0
		});
	}
	__getNodeRect() {
		if (!this.getNode()) return {
			x: -MAX_SAFE_INTEGER,
			y: -MAX_SAFE_INTEGER,
			width: 0,
			height: 0,
			rotation: 0
		};
		const totalPoints = [];
		this.nodes().map((node) => {
			const box = node.getClientRect({
				skipTransform: true,
				skipShadow: true,
				skipStroke: this.ignoreStroke()
			});
			const points = [
				{
					x: box.x,
					y: box.y
				},
				{
					x: box.x + box.width,
					y: box.y
				},
				{
					x: box.x + box.width,
					y: box.y + box.height
				},
				{
					x: box.x,
					y: box.y + box.height
				}
			];
			const trans = node.getAbsoluteTransform();
			points.forEach(function(point) {
				const transformed = trans.point(point);
				totalPoints.push(transformed);
			});
		});
		const tr = new Transform();
		tr.rotate(-Konva$2.getAngle(this.rotation()));
		let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
		totalPoints.forEach(function(point) {
			const transformed = tr.point(point);
			if (minX === void 0) {
				minX = maxX = transformed.x;
				minY = maxY = transformed.y;
			}
			minX = Math.min(minX, transformed.x);
			minY = Math.min(minY, transformed.y);
			maxX = Math.max(maxX, transformed.x);
			maxY = Math.max(maxY, transformed.y);
		});
		tr.invert();
		const p = tr.point({
			x: minX,
			y: minY
		});
		return {
			x: p.x,
			y: p.y,
			width: maxX - minX,
			height: maxY - minY,
			rotation: Konva$2.getAngle(this.rotation())
		};
	}
	getX() {
		return this._getNodeRect().x;
	}
	getY() {
		return this._getNodeRect().y;
	}
	getWidth() {
		return this._getNodeRect().width;
	}
	getHeight() {
		return this._getNodeRect().height;
	}
	_createElements() {
		this._createBack();
		ANCHORS_NAMES.forEach((name) => {
			this._createAnchor(name);
		});
		this._createAnchor("rotater");
	}
	_createAnchor(name) {
		const anchor = new Rect({
			stroke: "rgb(0, 161, 255)",
			fill: "white",
			strokeWidth: 1,
			name: name + " _anchor",
			dragDistance: 0,
			draggable: true,
			hitStrokeWidth: TOUCH_DEVICE ? 10 : "auto"
		});
		const self$1 = this;
		anchor.on("mousedown touchstart", function(e) {
			self$1._handleMouseDown(e);
		});
		anchor.on("dragstart", (e) => {
			anchor.stopDrag();
			e.cancelBubble = true;
		});
		anchor.on("dragend", (e) => {
			e.cancelBubble = true;
		});
		anchor.on("mouseenter", () => {
			const cursor = getCursor(name, Konva$2.getAngle(this.rotation()), this.rotateAnchorCursor());
			anchor.getStage().content && (anchor.getStage().content.style.cursor = cursor);
			this._cursorChange = true;
		});
		anchor.on("mouseout", () => {
			anchor.getStage().content && (anchor.getStage().content.style.cursor = "");
			this._cursorChange = false;
		});
		this.add(anchor);
	}
	_createBack() {
		const back = new Shape({
			name: "back",
			width: 0,
			height: 0,
			sceneFunc(ctx, shape) {
				const tr = shape.getParent();
				const padding = tr.padding();
				const width = shape.width();
				const height = shape.height();
				ctx.beginPath();
				ctx.rect(-padding, -padding, width + padding * 2, height + padding * 2);
				if (tr.rotateEnabled() && tr.rotateLineVisible()) {
					const rotateAnchorAngle = tr.rotateAnchorAngle();
					const rotateAnchorOffset = tr.rotateAnchorOffset();
					const rad = Util.degToRad(rotateAnchorAngle);
					const dirX = Math.sin(rad);
					const dirY = -Math.cos(rad);
					const cx = width / 2;
					const cy = height / 2;
					let t = Infinity;
					if (dirY < 0) t = Math.min(t, -cy / dirY);
					else if (dirY > 0) t = Math.min(t, (height - cy) / dirY);
					if (dirX < 0) t = Math.min(t, -cx / dirX);
					else if (dirX > 0) t = Math.min(t, (width - cx) / dirX);
					const edgeX = cx + dirX * t;
					const edgeY = cy + dirY * t;
					const sign = Util._sign(height);
					const endX = edgeX + dirX * rotateAnchorOffset * sign;
					const endY = edgeY + dirY * rotateAnchorOffset * sign;
					ctx.moveTo(edgeX, edgeY);
					ctx.lineTo(endX, endY);
				}
				ctx.fillStrokeShape(shape);
			},
			hitFunc: (ctx, shape) => {
				if (!this.shouldOverdrawWholeArea()) return;
				const padding = this.padding();
				ctx.beginPath();
				ctx.rect(-padding, -padding, shape.width() + padding * 2, shape.height() + padding * 2);
				ctx.fillStrokeShape(shape);
			}
		});
		this.add(back);
		this._proxyDrag(back);
		back.on("dragstart", (e) => {
			e.cancelBubble = true;
		});
		back.on("dragmove", (e) => {
			e.cancelBubble = true;
		});
		back.on("dragend", (e) => {
			e.cancelBubble = true;
		});
		this.on("dragmove", (e) => {
			this.update();
		});
	}
	_handleMouseDown(e) {
		if (this._transforming) return;
		this._movingAnchorName = e.target.name().split(" ")[0];
		const attrs = this._getNodeRect();
		const width = attrs.width;
		const height = attrs.height;
		const hypotenuse = Math.sqrt(Math.pow(width, 2) + Math.pow(height, 2));
		this.sin = Math.abs(height / hypotenuse);
		this.cos = Math.abs(width / hypotenuse);
		if (typeof window !== "undefined") {
			window.addEventListener("mousemove", this._handleMouseMove);
			window.addEventListener("touchmove", this._handleMouseMove);
			window.addEventListener("mouseup", this._handleMouseUp, true);
			window.addEventListener("touchend", this._handleMouseUp, true);
		}
		this._transforming = true;
		const ap = e.target.getAbsolutePosition();
		const pos = e.target.getStage().getPointerPosition();
		this._anchorDragOffset = {
			x: pos.x - ap.x,
			y: pos.y - ap.y
		};
		activeTransformersCount++;
		this._fire("transformstart", {
			evt: e.evt,
			target: this.getNode()
		});
		this._nodes.forEach((target) => {
			target._fire("transformstart", {
				evt: e.evt,
				target
			});
		});
	}
	_handleMouseMove(e) {
		let x, y, newHypotenuse;
		const anchorNode = this.findOne("." + this._movingAnchorName);
		const stage = anchorNode.getStage();
		stage.setPointersPositions(e);
		const pp = stage.getPointerPosition();
		let newNodePos = {
			x: pp.x - this._anchorDragOffset.x,
			y: pp.y - this._anchorDragOffset.y
		};
		const oldAbs = anchorNode.getAbsolutePosition();
		if (this.anchorDragBoundFunc()) newNodePos = this.anchorDragBoundFunc()(oldAbs, newNodePos, e);
		anchorNode.setAbsolutePosition(newNodePos);
		const newAbs = anchorNode.getAbsolutePosition();
		if (oldAbs.x === newAbs.x && oldAbs.y === newAbs.y) return;
		if (this._movingAnchorName === "rotater") {
			const attrs = this._getNodeRect();
			x = anchorNode.x() - attrs.width / 2;
			y = -anchorNode.y() + attrs.height / 2;
			const rotateAnchorAngleRad = Konva$2.getAngle(this.rotateAnchorAngle());
			let delta = Math.atan2(-y, x) + Math.PI / 2 - rotateAnchorAngleRad;
			if (attrs.height < 0) delta -= Math.PI;
			const newRotation = Konva$2.getAngle(this.rotation()) + delta;
			const tol = Konva$2.getAngle(this.rotationSnapTolerance());
			const shape = rotateAroundCenter(attrs, getSnap(this.rotationSnaps(), newRotation, tol) - attrs.rotation);
			this._fitNodesInto(shape, e);
			return;
		}
		const shiftBehavior = this.shiftBehavior();
		let keepProportion;
		if (shiftBehavior === "inverted") keepProportion = this.keepRatio() && !e.shiftKey;
		else if (shiftBehavior === "none") keepProportion = this.keepRatio();
		else keepProportion = this.keepRatio() || e.shiftKey;
		let centeredScaling = this.centeredScaling() || e.altKey;
		if (this._movingAnchorName === "top-left") {
			if (keepProportion) {
				const comparePoint = centeredScaling ? {
					x: this.width() / 2,
					y: this.height() / 2
				} : {
					x: this.findOne(".bottom-right").x(),
					y: this.findOne(".bottom-right").y()
				};
				newHypotenuse = Math.sqrt(Math.pow(comparePoint.x - anchorNode.x(), 2) + Math.pow(comparePoint.y - anchorNode.y(), 2));
				const reverseX = this.findOne(".top-left").x() > comparePoint.x ? -1 : 1;
				const reverseY = this.findOne(".top-left").y() > comparePoint.y ? -1 : 1;
				x = newHypotenuse * this.cos * reverseX;
				y = newHypotenuse * this.sin * reverseY;
				this.findOne(".top-left").x(comparePoint.x - x);
				this.findOne(".top-left").y(comparePoint.y - y);
			}
		} else if (this._movingAnchorName === "top-center") this.findOne(".top-left").y(anchorNode.y());
		else if (this._movingAnchorName === "top-right") {
			if (keepProportion) {
				const comparePoint = centeredScaling ? {
					x: this.width() / 2,
					y: this.height() / 2
				} : {
					x: this.findOne(".bottom-left").x(),
					y: this.findOne(".bottom-left").y()
				};
				newHypotenuse = Math.sqrt(Math.pow(anchorNode.x() - comparePoint.x, 2) + Math.pow(comparePoint.y - anchorNode.y(), 2));
				const reverseX = this.findOne(".top-right").x() < comparePoint.x ? -1 : 1;
				const reverseY = this.findOne(".top-right").y() > comparePoint.y ? -1 : 1;
				x = newHypotenuse * this.cos * reverseX;
				y = newHypotenuse * this.sin * reverseY;
				this.findOne(".top-right").x(comparePoint.x + x);
				this.findOne(".top-right").y(comparePoint.y - y);
			}
			var pos = anchorNode.position();
			this.findOne(".top-left").y(pos.y);
			this.findOne(".bottom-right").x(pos.x);
		} else if (this._movingAnchorName === "middle-left") this.findOne(".top-left").x(anchorNode.x());
		else if (this._movingAnchorName === "middle-right") this.findOne(".bottom-right").x(anchorNode.x());
		else if (this._movingAnchorName === "bottom-left") {
			if (keepProportion) {
				const comparePoint = centeredScaling ? {
					x: this.width() / 2,
					y: this.height() / 2
				} : {
					x: this.findOne(".top-right").x(),
					y: this.findOne(".top-right").y()
				};
				newHypotenuse = Math.sqrt(Math.pow(comparePoint.x - anchorNode.x(), 2) + Math.pow(anchorNode.y() - comparePoint.y, 2));
				const reverseX = comparePoint.x < anchorNode.x() ? -1 : 1;
				const reverseY = anchorNode.y() < comparePoint.y ? -1 : 1;
				x = newHypotenuse * this.cos * reverseX;
				y = newHypotenuse * this.sin * reverseY;
				anchorNode.x(comparePoint.x - x);
				anchorNode.y(comparePoint.y + y);
			}
			pos = anchorNode.position();
			this.findOne(".top-left").x(pos.x);
			this.findOne(".bottom-right").y(pos.y);
		} else if (this._movingAnchorName === "bottom-center") this.findOne(".bottom-right").y(anchorNode.y());
		else if (this._movingAnchorName === "bottom-right") {
			if (keepProportion) {
				const comparePoint = centeredScaling ? {
					x: this.width() / 2,
					y: this.height() / 2
				} : {
					x: this.findOne(".top-left").x(),
					y: this.findOne(".top-left").y()
				};
				newHypotenuse = Math.sqrt(Math.pow(anchorNode.x() - comparePoint.x, 2) + Math.pow(anchorNode.y() - comparePoint.y, 2));
				const reverseX = this.findOne(".bottom-right").x() < comparePoint.x ? -1 : 1;
				const reverseY = this.findOne(".bottom-right").y() < comparePoint.y ? -1 : 1;
				x = newHypotenuse * this.cos * reverseX;
				y = newHypotenuse * this.sin * reverseY;
				this.findOne(".bottom-right").x(comparePoint.x + x);
				this.findOne(".bottom-right").y(comparePoint.y + y);
			}
		} else console.error(/* @__PURE__ */ new Error("Wrong position argument of selection resizer: " + this._movingAnchorName));
		centeredScaling = this.centeredScaling() || e.altKey;
		if (centeredScaling) {
			const topLeft = this.findOne(".top-left");
			const bottomRight = this.findOne(".bottom-right");
			const topOffsetX = topLeft.x();
			const topOffsetY = topLeft.y();
			const bottomOffsetX = this.getWidth() - bottomRight.x();
			const bottomOffsetY = this.getHeight() - bottomRight.y();
			bottomRight.move({
				x: -topOffsetX,
				y: -topOffsetY
			});
			topLeft.move({
				x: bottomOffsetX,
				y: bottomOffsetY
			});
		}
		const absPos = this.findOne(".top-left").getAbsolutePosition();
		x = absPos.x;
		y = absPos.y;
		const width = this.findOne(".bottom-right").x() - this.findOne(".top-left").x();
		const height = this.findOne(".bottom-right").y() - this.findOne(".top-left").y();
		this._fitNodesInto({
			x,
			y,
			width,
			height,
			rotation: Konva$2.getAngle(this.rotation())
		}, e);
	}
	_handleMouseUp(e) {
		this._removeEvents(e);
	}
	getAbsoluteTransform() {
		return this.getTransform();
	}
	_removeEvents(e) {
		var _a;
		if (this._transforming) {
			this._transforming = false;
			if (typeof window !== "undefined") {
				window.removeEventListener("mousemove", this._handleMouseMove);
				window.removeEventListener("touchmove", this._handleMouseMove);
				window.removeEventListener("mouseup", this._handleMouseUp, true);
				window.removeEventListener("touchend", this._handleMouseUp, true);
			}
			const node = this.getNode();
			activeTransformersCount--;
			this._fire("transformend", {
				evt: e,
				target: node
			});
			(_a = this.getLayer()) === null || _a === void 0 || _a.batchDraw();
			if (node) this._nodes.forEach((target) => {
				var _a$1;
				target._fire("transformend", {
					evt: e,
					target
				});
				(_a$1 = target.getLayer()) === null || _a$1 === void 0 || _a$1.batchDraw();
			});
			this._movingAnchorName = null;
		}
	}
	_fitNodesInto(newAttrs, evt) {
		const oldAttrs = this._getNodeRect();
		const minSize = 1;
		if (Util._inRange(newAttrs.width, -this.padding() * 2 - minSize, minSize)) {
			this.update();
			return;
		}
		if (Util._inRange(newAttrs.height, -this.padding() * 2 - minSize, minSize)) {
			this.update();
			return;
		}
		const t = new Transform();
		t.rotate(Konva$2.getAngle(this.rotation()));
		if (this._movingAnchorName && newAttrs.width < 0 && this._movingAnchorName.indexOf("left") >= 0) {
			const offset = t.point({
				x: -this.padding() * 2,
				y: 0
			});
			newAttrs.x += offset.x;
			newAttrs.y += offset.y;
			newAttrs.width += this.padding() * 2;
			this._movingAnchorName = this._movingAnchorName.replace("left", "right");
			this._anchorDragOffset.x -= offset.x;
			this._anchorDragOffset.y -= offset.y;
		} else if (this._movingAnchorName && newAttrs.width < 0 && this._movingAnchorName.indexOf("right") >= 0) {
			const offset = t.point({
				x: this.padding() * 2,
				y: 0
			});
			this._movingAnchorName = this._movingAnchorName.replace("right", "left");
			this._anchorDragOffset.x -= offset.x;
			this._anchorDragOffset.y -= offset.y;
			newAttrs.width += this.padding() * 2;
		}
		if (this._movingAnchorName && newAttrs.height < 0 && this._movingAnchorName.indexOf("top") >= 0) {
			const offset = t.point({
				x: 0,
				y: -this.padding() * 2
			});
			newAttrs.x += offset.x;
			newAttrs.y += offset.y;
			this._movingAnchorName = this._movingAnchorName.replace("top", "bottom");
			this._anchorDragOffset.x -= offset.x;
			this._anchorDragOffset.y -= offset.y;
			newAttrs.height += this.padding() * 2;
		} else if (this._movingAnchorName && newAttrs.height < 0 && this._movingAnchorName.indexOf("bottom") >= 0) {
			const offset = t.point({
				x: 0,
				y: this.padding() * 2
			});
			this._movingAnchorName = this._movingAnchorName.replace("bottom", "top");
			this._anchorDragOffset.x -= offset.x;
			this._anchorDragOffset.y -= offset.y;
			newAttrs.height += this.padding() * 2;
		}
		if (this.boundBoxFunc()) {
			const bounded = this.boundBoxFunc()(oldAttrs, newAttrs);
			if (bounded) newAttrs = bounded;
			else Util.warn("boundBoxFunc returned falsy. You should return new bound rect from it!");
		}
		const baseSize = 1e7;
		const oldTr = new Transform();
		oldTr.translate(oldAttrs.x, oldAttrs.y);
		oldTr.rotate(oldAttrs.rotation);
		oldTr.scale(oldAttrs.width / baseSize, oldAttrs.height / baseSize);
		const newTr = new Transform();
		const newScaleX = newAttrs.width / baseSize;
		const newScaleY = newAttrs.height / baseSize;
		if (this.flipEnabled() === false) {
			newTr.translate(newAttrs.x, newAttrs.y);
			newTr.rotate(newAttrs.rotation);
			newTr.translate(newAttrs.width < 0 ? newAttrs.width : 0, newAttrs.height < 0 ? newAttrs.height : 0);
			newTr.scale(Math.abs(newScaleX), Math.abs(newScaleY));
		} else {
			newTr.translate(newAttrs.x, newAttrs.y);
			newTr.rotate(newAttrs.rotation);
			newTr.scale(newScaleX, newScaleY);
		}
		const delta = newTr.multiply(oldTr.invert());
		this._nodes.forEach((node) => {
			var _a;
			if (!node.getStage()) return;
			const parentTransform = node.getParent().getAbsoluteTransform();
			const localTransform = node.getTransform().copy();
			localTransform.translate(node.offsetX(), node.offsetY());
			const newLocalTransform = new Transform();
			newLocalTransform.multiply(parentTransform.copy().invert()).multiply(delta).multiply(parentTransform).multiply(localTransform);
			const attrs = newLocalTransform.decompose();
			node.setAttrs(attrs);
			(_a = node.getLayer()) === null || _a === void 0 || _a.batchDraw();
		});
		this.rotation(Util._getRotation(newAttrs.rotation));
		this._nodes.forEach((node) => {
			this._fire("transform", {
				evt,
				target: node
			});
			node._fire("transform", {
				evt,
				target: node
			});
		});
		this._resetTransformCache();
		this.update();
		this.getLayer().batchDraw();
	}
	forceUpdate() {
		this._resetTransformCache();
		this.update();
	}
	_batchChangeChild(selector, attrs) {
		this.findOne(selector).setAttrs(attrs);
	}
	update() {
		var _a;
		const attrs = this._getNodeRect();
		this.rotation(Util._getRotation(attrs.rotation));
		const width = attrs.width;
		const height = attrs.height;
		const enabledAnchors = this.enabledAnchors();
		const resizeEnabled = this.resizeEnabled();
		const padding = this.padding();
		const anchorSize = this.anchorSize();
		const anchors = this.find("._anchor");
		anchors.forEach((node) => {
			node.setAttrs({
				width: anchorSize,
				height: anchorSize,
				offsetX: anchorSize / 2,
				offsetY: anchorSize / 2,
				stroke: this.anchorStroke(),
				strokeWidth: this.anchorStrokeWidth(),
				fill: this.anchorFill(),
				cornerRadius: this.anchorCornerRadius()
			});
		});
		this._batchChangeChild(".top-left", {
			x: 0,
			y: 0,
			offsetX: anchorSize / 2 + padding,
			offsetY: anchorSize / 2 + padding,
			visible: resizeEnabled && enabledAnchors.indexOf("top-left") >= 0
		});
		this._batchChangeChild(".top-center", {
			x: width / 2,
			y: 0,
			offsetY: anchorSize / 2 + padding,
			visible: resizeEnabled && enabledAnchors.indexOf("top-center") >= 0
		});
		this._batchChangeChild(".top-right", {
			x: width,
			y: 0,
			offsetX: anchorSize / 2 - padding,
			offsetY: anchorSize / 2 + padding,
			visible: resizeEnabled && enabledAnchors.indexOf("top-right") >= 0
		});
		this._batchChangeChild(".middle-left", {
			x: 0,
			y: height / 2,
			offsetX: anchorSize / 2 + padding,
			visible: resizeEnabled && enabledAnchors.indexOf("middle-left") >= 0
		});
		this._batchChangeChild(".middle-right", {
			x: width,
			y: height / 2,
			offsetX: anchorSize / 2 - padding,
			visible: resizeEnabled && enabledAnchors.indexOf("middle-right") >= 0
		});
		this._batchChangeChild(".bottom-left", {
			x: 0,
			y: height,
			offsetX: anchorSize / 2 + padding,
			offsetY: anchorSize / 2 - padding,
			visible: resizeEnabled && enabledAnchors.indexOf("bottom-left") >= 0
		});
		this._batchChangeChild(".bottom-center", {
			x: width / 2,
			y: height,
			offsetY: anchorSize / 2 - padding,
			visible: resizeEnabled && enabledAnchors.indexOf("bottom-center") >= 0
		});
		this._batchChangeChild(".bottom-right", {
			x: width,
			y: height,
			offsetX: anchorSize / 2 - padding,
			offsetY: anchorSize / 2 - padding,
			visible: resizeEnabled && enabledAnchors.indexOf("bottom-right") >= 0
		});
		const rotateAnchorAngle = this.rotateAnchorAngle();
		const rotateAnchorOffset = this.rotateAnchorOffset();
		const rad = Util.degToRad(rotateAnchorAngle);
		const dirX = Math.sin(rad);
		const dirY = -Math.cos(rad);
		const cx = width / 2;
		const cy = height / 2;
		let t = Infinity;
		if (dirY < 0) t = Math.min(t, -cy / dirY);
		else if (dirY > 0) t = Math.min(t, (height - cy) / dirY);
		if (dirX < 0) t = Math.min(t, -cx / dirX);
		else if (dirX > 0) t = Math.min(t, (width - cx) / dirX);
		const edgeX = cx + dirX * t;
		const edgeY = cy + dirY * t;
		const sign = Util._sign(height);
		this._batchChangeChild(".rotater", {
			x: edgeX + dirX * rotateAnchorOffset * sign,
			y: edgeY + dirY * rotateAnchorOffset * sign - padding * dirY,
			visible: this.rotateEnabled()
		});
		this._batchChangeChild(".back", {
			width,
			height,
			visible: this.borderEnabled(),
			stroke: this.borderStroke(),
			strokeWidth: this.borderStrokeWidth(),
			dash: this.borderDash(),
			draggable: this.nodes().some((node) => node.draggable()),
			x: 0,
			y: 0
		});
		const styleFunc = this.anchorStyleFunc();
		if (styleFunc) anchors.forEach((node) => {
			styleFunc(node);
		});
		(_a = this.getLayer()) === null || _a === void 0 || _a.batchDraw();
	}
	isTransforming() {
		return this._transforming;
	}
	stopTransform() {
		if (this._transforming) {
			this._removeEvents();
			const anchorNode = this.findOne("." + this._movingAnchorName);
			if (anchorNode) anchorNode.stopDrag();
		}
	}
	destroy() {
		if (this.getStage() && this._cursorChange) this.getStage().content && (this.getStage().content.style.cursor = "");
		Group.prototype.destroy.call(this);
		this.detach();
		this._removeEvents();
		return this;
	}
	toObject() {
		return Node.prototype.toObject.call(this);
	}
	clone(obj) {
		return Node.prototype.clone.call(this, obj);
	}
	getClientRect() {
		if (this.nodes().length > 0) return super.getClientRect();
		else return {
			x: 0,
			y: 0,
			width: 0,
			height: 0
		};
	}
};
Transformer.isTransforming = () => {
	return activeTransformersCount > 0;
};
function validateAnchors(val) {
	if (!(val instanceof Array)) Util.warn("enabledAnchors value should be an array");
	if (val instanceof Array) val.forEach(function(name) {
		if (ANCHORS_NAMES.indexOf(name) === -1) Util.warn("Unknown anchor name: " + name + ". Available names are: " + ANCHORS_NAMES.join(", "));
	});
	return val || [];
}
Transformer.prototype.className = "Transformer";
_registerNode(Transformer);
Factory.addGetterSetter(Transformer, "enabledAnchors", ANCHORS_NAMES, validateAnchors);
Factory.addGetterSetter(Transformer, "flipEnabled", true, getBooleanValidator());
Factory.addGetterSetter(Transformer, "resizeEnabled", true);
Factory.addGetterSetter(Transformer, "anchorSize", 10, getNumberValidator());
Factory.addGetterSetter(Transformer, "rotateEnabled", true);
Factory.addGetterSetter(Transformer, "rotateLineVisible", true);
Factory.addGetterSetter(Transformer, "rotationSnaps", []);
Factory.addGetterSetter(Transformer, "rotateAnchorOffset", 50, getNumberValidator());
Factory.addGetterSetter(Transformer, "rotateAnchorAngle", 0, getNumberValidator());
Factory.addGetterSetter(Transformer, "rotateAnchorCursor", "crosshair");
Factory.addGetterSetter(Transformer, "rotationSnapTolerance", 5, getNumberValidator());
Factory.addGetterSetter(Transformer, "borderEnabled", true);
Factory.addGetterSetter(Transformer, "anchorStroke", "rgb(0, 161, 255)");
Factory.addGetterSetter(Transformer, "anchorStrokeWidth", 1, getNumberValidator());
Factory.addGetterSetter(Transformer, "anchorFill", "white");
Factory.addGetterSetter(Transformer, "anchorCornerRadius", 0, getNumberValidator());
Factory.addGetterSetter(Transformer, "borderStroke", "rgb(0, 161, 255)");
Factory.addGetterSetter(Transformer, "borderStrokeWidth", 1, getNumberValidator());
Factory.addGetterSetter(Transformer, "borderDash");
Factory.addGetterSetter(Transformer, "keepRatio", true);
Factory.addGetterSetter(Transformer, "shiftBehavior", "default");
Factory.addGetterSetter(Transformer, "centeredScaling", false);
Factory.addGetterSetter(Transformer, "ignoreStroke", false);
Factory.addGetterSetter(Transformer, "padding", 0, getNumberValidator());
Factory.addGetterSetter(Transformer, "nodes");
Factory.addGetterSetter(Transformer, "node");
Factory.addGetterSetter(Transformer, "boundBoxFunc");
Factory.addGetterSetter(Transformer, "anchorDragBoundFunc");
Factory.addGetterSetter(Transformer, "anchorStyleFunc");
Factory.addGetterSetter(Transformer, "shouldOverdrawWholeArea", false);
Factory.addGetterSetter(Transformer, "useSingleNodeRotation", true);
Factory.backCompat(Transformer, {
	lineEnabled: "borderEnabled",
	rotateHandlerOffset: "rotateAnchorOffset",
	enabledHandlers: "enabledAnchors"
});
var Wedge = class extends Shape {
	_sceneFunc(context) {
		context.beginPath();
		context.arc(0, 0, this.radius(), 0, Konva$2.getAngle(this.angle()), this.clockwise());
		context.lineTo(0, 0);
		context.closePath();
		context.fillStrokeShape(this);
	}
	getWidth() {
		return this.radius() * 2;
	}
	getHeight() {
		return this.radius() * 2;
	}
	setWidth(width) {
		this.radius(width / 2);
	}
	setHeight(height) {
		this.radius(height / 2);
	}
};
Wedge.prototype.className = "Wedge";
Wedge.prototype._centroid = true;
Wedge.prototype._attrsAffectingSize = ["radius"];
_registerNode(Wedge);
Factory.addGetterSetter(Wedge, "radius", 0, getNumberValidator());
Factory.addGetterSetter(Wedge, "angle", 0, getNumberValidator());
Factory.addGetterSetter(Wedge, "clockwise", false);
Factory.backCompat(Wedge, {
	angleDeg: "angle",
	getAngleDeg: "getAngle",
	setAngleDeg: "setAngle"
});
function BlurStack() {
	this.r = 0;
	this.g = 0;
	this.b = 0;
	this.a = 0;
	this.next = null;
}
var mul_table = [
	512,
	512,
	456,
	512,
	328,
	456,
	335,
	512,
	405,
	328,
	271,
	456,
	388,
	335,
	292,
	512,
	454,
	405,
	364,
	328,
	298,
	271,
	496,
	456,
	420,
	388,
	360,
	335,
	312,
	292,
	273,
	512,
	482,
	454,
	428,
	405,
	383,
	364,
	345,
	328,
	312,
	298,
	284,
	271,
	259,
	496,
	475,
	456,
	437,
	420,
	404,
	388,
	374,
	360,
	347,
	335,
	323,
	312,
	302,
	292,
	282,
	273,
	265,
	512,
	497,
	482,
	468,
	454,
	441,
	428,
	417,
	405,
	394,
	383,
	373,
	364,
	354,
	345,
	337,
	328,
	320,
	312,
	305,
	298,
	291,
	284,
	278,
	271,
	265,
	259,
	507,
	496,
	485,
	475,
	465,
	456,
	446,
	437,
	428,
	420,
	412,
	404,
	396,
	388,
	381,
	374,
	367,
	360,
	354,
	347,
	341,
	335,
	329,
	323,
	318,
	312,
	307,
	302,
	297,
	292,
	287,
	282,
	278,
	273,
	269,
	265,
	261,
	512,
	505,
	497,
	489,
	482,
	475,
	468,
	461,
	454,
	447,
	441,
	435,
	428,
	422,
	417,
	411,
	405,
	399,
	394,
	389,
	383,
	378,
	373,
	368,
	364,
	359,
	354,
	350,
	345,
	341,
	337,
	332,
	328,
	324,
	320,
	316,
	312,
	309,
	305,
	301,
	298,
	294,
	291,
	287,
	284,
	281,
	278,
	274,
	271,
	268,
	265,
	262,
	259,
	257,
	507,
	501,
	496,
	491,
	485,
	480,
	475,
	470,
	465,
	460,
	456,
	451,
	446,
	442,
	437,
	433,
	428,
	424,
	420,
	416,
	412,
	408,
	404,
	400,
	396,
	392,
	388,
	385,
	381,
	377,
	374,
	370,
	367,
	363,
	360,
	357,
	354,
	350,
	347,
	344,
	341,
	338,
	335,
	332,
	329,
	326,
	323,
	320,
	318,
	315,
	312,
	310,
	307,
	304,
	302,
	299,
	297,
	294,
	292,
	289,
	287,
	285,
	282,
	280,
	278,
	275,
	273,
	271,
	269,
	267,
	265,
	263,
	261,
	259
];
var shg_table = [
	9,
	11,
	12,
	13,
	13,
	14,
	14,
	15,
	15,
	15,
	15,
	16,
	16,
	16,
	16,
	17,
	17,
	17,
	17,
	17,
	17,
	17,
	18,
	18,
	18,
	18,
	18,
	18,
	18,
	18,
	18,
	19,
	19,
	19,
	19,
	19,
	19,
	19,
	19,
	19,
	19,
	19,
	19,
	19,
	19,
	20,
	20,
	20,
	20,
	20,
	20,
	20,
	20,
	20,
	20,
	20,
	20,
	20,
	20,
	20,
	20,
	20,
	20,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	21,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	22,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	23,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24,
	24
];
function filterGaussBlurRGBA(imageData, radius) {
	const pixels = imageData.data, width = imageData.width, height = imageData.height;
	let p, yi, yw, r_sum, g_sum, b_sum, a_sum, r_out_sum, g_out_sum, b_out_sum, a_out_sum, r_in_sum, g_in_sum, b_in_sum, a_in_sum, pr, pg, pb, pa, rbs;
	const div = radius + radius + 1, widthMinus1 = width - 1, heightMinus1 = height - 1, radiusPlus1 = radius + 1, sumFactor = radiusPlus1 * (radiusPlus1 + 1) / 2, stackStart = new BlurStack(), mul_sum = mul_table[radius], shg_sum = shg_table[radius];
	let stackEnd = null, stack = stackStart, stackIn = null, stackOut = null;
	for (let i = 1; i < div; i++) {
		stack = stack.next = new BlurStack();
		if (i === radiusPlus1) stackEnd = stack;
	}
	stack.next = stackStart;
	yw = yi = 0;
	for (let y = 0; y < height; y++) {
		r_in_sum = g_in_sum = b_in_sum = a_in_sum = r_sum = g_sum = b_sum = a_sum = 0;
		r_out_sum = radiusPlus1 * (pr = pixels[yi]);
		g_out_sum = radiusPlus1 * (pg = pixels[yi + 1]);
		b_out_sum = radiusPlus1 * (pb = pixels[yi + 2]);
		a_out_sum = radiusPlus1 * (pa = pixels[yi + 3]);
		r_sum += sumFactor * pr;
		g_sum += sumFactor * pg;
		b_sum += sumFactor * pb;
		a_sum += sumFactor * pa;
		stack = stackStart;
		for (let i = 0; i < radiusPlus1; i++) {
			stack.r = pr;
			stack.g = pg;
			stack.b = pb;
			stack.a = pa;
			stack = stack.next;
		}
		for (let i = 1; i < radiusPlus1; i++) {
			p = yi + ((widthMinus1 < i ? widthMinus1 : i) << 2);
			r_sum += (stack.r = pr = pixels[p]) * (rbs = radiusPlus1 - i);
			g_sum += (stack.g = pg = pixels[p + 1]) * rbs;
			b_sum += (stack.b = pb = pixels[p + 2]) * rbs;
			a_sum += (stack.a = pa = pixels[p + 3]) * rbs;
			r_in_sum += pr;
			g_in_sum += pg;
			b_in_sum += pb;
			a_in_sum += pa;
			stack = stack.next;
		}
		stackIn = stackStart;
		stackOut = stackEnd;
		for (let x = 0; x < width; x++) {
			pixels[yi + 3] = pa = a_sum * mul_sum >> shg_sum;
			if (pa !== 0) {
				pa = 255 / pa;
				pixels[yi] = (r_sum * mul_sum >> shg_sum) * pa;
				pixels[yi + 1] = (g_sum * mul_sum >> shg_sum) * pa;
				pixels[yi + 2] = (b_sum * mul_sum >> shg_sum) * pa;
			} else pixels[yi] = pixels[yi + 1] = pixels[yi + 2] = 0;
			r_sum -= r_out_sum;
			g_sum -= g_out_sum;
			b_sum -= b_out_sum;
			a_sum -= a_out_sum;
			r_out_sum -= stackIn.r;
			g_out_sum -= stackIn.g;
			b_out_sum -= stackIn.b;
			a_out_sum -= stackIn.a;
			p = yw + ((p = x + radius + 1) < widthMinus1 ? p : widthMinus1) << 2;
			r_in_sum += stackIn.r = pixels[p];
			g_in_sum += stackIn.g = pixels[p + 1];
			b_in_sum += stackIn.b = pixels[p + 2];
			a_in_sum += stackIn.a = pixels[p + 3];
			r_sum += r_in_sum;
			g_sum += g_in_sum;
			b_sum += b_in_sum;
			a_sum += a_in_sum;
			stackIn = stackIn.next;
			r_out_sum += pr = stackOut.r;
			g_out_sum += pg = stackOut.g;
			b_out_sum += pb = stackOut.b;
			a_out_sum += pa = stackOut.a;
			r_in_sum -= pr;
			g_in_sum -= pg;
			b_in_sum -= pb;
			a_in_sum -= pa;
			stackOut = stackOut.next;
			yi += 4;
		}
		yw += width;
	}
	for (let x = 0; x < width; x++) {
		g_in_sum = b_in_sum = a_in_sum = r_in_sum = g_sum = b_sum = a_sum = r_sum = 0;
		yi = x << 2;
		r_out_sum = radiusPlus1 * (pr = pixels[yi]);
		g_out_sum = radiusPlus1 * (pg = pixels[yi + 1]);
		b_out_sum = radiusPlus1 * (pb = pixels[yi + 2]);
		a_out_sum = radiusPlus1 * (pa = pixels[yi + 3]);
		r_sum += sumFactor * pr;
		g_sum += sumFactor * pg;
		b_sum += sumFactor * pb;
		a_sum += sumFactor * pa;
		stack = stackStart;
		for (let i = 0; i < radiusPlus1; i++) {
			stack.r = pr;
			stack.g = pg;
			stack.b = pb;
			stack.a = pa;
			stack = stack.next;
		}
		let yp = width;
		for (let i = 1; i <= radius; i++) {
			yi = yp + x << 2;
			r_sum += (stack.r = pr = pixels[yi]) * (rbs = radiusPlus1 - i);
			g_sum += (stack.g = pg = pixels[yi + 1]) * rbs;
			b_sum += (stack.b = pb = pixels[yi + 2]) * rbs;
			a_sum += (stack.a = pa = pixels[yi + 3]) * rbs;
			r_in_sum += pr;
			g_in_sum += pg;
			b_in_sum += pb;
			a_in_sum += pa;
			stack = stack.next;
			if (i < heightMinus1) yp += width;
		}
		yi = x;
		stackIn = stackStart;
		stackOut = stackEnd;
		for (let y = 0; y < height; y++) {
			p = yi << 2;
			pixels[p + 3] = pa = a_sum * mul_sum >> shg_sum;
			if (pa > 0) {
				pa = 255 / pa;
				pixels[p] = (r_sum * mul_sum >> shg_sum) * pa;
				pixels[p + 1] = (g_sum * mul_sum >> shg_sum) * pa;
				pixels[p + 2] = (b_sum * mul_sum >> shg_sum) * pa;
			} else pixels[p] = pixels[p + 1] = pixels[p + 2] = 0;
			r_sum -= r_out_sum;
			g_sum -= g_out_sum;
			b_sum -= b_out_sum;
			a_sum -= a_out_sum;
			r_out_sum -= stackIn.r;
			g_out_sum -= stackIn.g;
			b_out_sum -= stackIn.b;
			a_out_sum -= stackIn.a;
			p = x + ((p = y + radiusPlus1) < heightMinus1 ? p : heightMinus1) * width << 2;
			r_sum += r_in_sum += stackIn.r = pixels[p];
			g_sum += g_in_sum += stackIn.g = pixels[p + 1];
			b_sum += b_in_sum += stackIn.b = pixels[p + 2];
			a_sum += a_in_sum += stackIn.a = pixels[p + 3];
			stackIn = stackIn.next;
			r_out_sum += pr = stackOut.r;
			g_out_sum += pg = stackOut.g;
			b_out_sum += pb = stackOut.b;
			a_out_sum += pa = stackOut.a;
			r_in_sum -= pr;
			g_in_sum -= pg;
			b_in_sum -= pb;
			a_in_sum -= pa;
			stackOut = stackOut.next;
			yi += width;
		}
	}
}
const Blur = function Blur$1(imageData) {
	const radius = Math.round(this.blurRadius());
	if (radius > 0) filterGaussBlurRGBA(imageData, radius);
};
Factory.addGetterSetter(Node, "blurRadius", 0, getNumberValidator(), Factory.afterSetFilter);
const Brighten = function(imageData) {
	const brightness = this.brightness() * 255, data = imageData.data, len = data.length;
	for (let i = 0; i < len; i += 4) {
		data[i] += brightness;
		data[i + 1] += brightness;
		data[i + 2] += brightness;
	}
};
Factory.addGetterSetter(Node, "brightness", 0, getNumberValidator(), Factory.afterSetFilter);
const Brightness = function(imageData) {
	const brightness = this.brightness(), data = imageData.data, len = data.length;
	for (let i = 0; i < len; i += 4) {
		data[i] = Math.min(255, data[i] * brightness);
		data[i + 1] = Math.min(255, data[i + 1] * brightness);
		data[i + 2] = Math.min(255, data[i + 2] * brightness);
	}
};
const Contrast = function(imageData) {
	const adjust = Math.pow((this.contrast() + 100) / 100, 2);
	const data = imageData.data, nPixels = data.length;
	let red = 150, green = 150, blue = 150;
	for (let i = 0; i < nPixels; i += 4) {
		red = data[i];
		green = data[i + 1];
		blue = data[i + 2];
		red /= 255;
		red -= .5;
		red *= adjust;
		red += .5;
		red *= 255;
		green /= 255;
		green -= .5;
		green *= adjust;
		green += .5;
		green *= 255;
		blue /= 255;
		blue -= .5;
		blue *= adjust;
		blue += .5;
		blue *= 255;
		red = red < 0 ? 0 : red > 255 ? 255 : red;
		green = green < 0 ? 0 : green > 255 ? 255 : green;
		blue = blue < 0 ? 0 : blue > 255 ? 255 : blue;
		data[i] = red;
		data[i + 1] = green;
		data[i + 2] = blue;
	}
};
Factory.addGetterSetter(Node, "contrast", 0, getNumberValidator(), Factory.afterSetFilter);
const Emboss = function(imageData) {
	var _a, _b, _c, _d, _e, _f, _g, _h, _j;
	const data = imageData.data;
	const w = imageData.width;
	const h = imageData.height;
	const strength01 = Math.min(1, Math.max(0, (_b = (_a = this.embossStrength) === null || _a === void 0 ? void 0 : _a.call(this)) !== null && _b !== void 0 ? _b : .5));
	const whiteLevel01 = Math.min(1, Math.max(0, (_d = (_c = this.embossWhiteLevel) === null || _c === void 0 ? void 0 : _c.call(this)) !== null && _d !== void 0 ? _d : .5));
	const directionDeg = (_g = {
		"top-left": 315,
		top: 270,
		"top-right": 225,
		right: 180,
		"bottom-right": 135,
		bottom: 90,
		"bottom-left": 45,
		left: 0
	}[(_f = (_e = this.embossDirection) === null || _e === void 0 ? void 0 : _e.call(this)) !== null && _f !== void 0 ? _f : "top-left"]) !== null && _g !== void 0 ? _g : 315;
	const blend = !!((_j = (_h = this.embossBlend) === null || _h === void 0 ? void 0 : _h.call(this)) !== null && _j !== void 0 ? _j : false);
	const strength = strength01 * 10;
	const bias = whiteLevel01 * 255;
	const dirRad = directionDeg * Math.PI / 180;
	const cx = Math.cos(dirRad);
	const cy = Math.sin(dirRad);
	const SCALE = 128 / 1020 * strength;
	const src = new Uint8ClampedArray(data);
	const lum = new Float32Array(w * h);
	for (let p = 0, i = 0; i < data.length; i += 4, p++) lum[p] = .2126 * src[i] + .7152 * src[i + 1] + .0722 * src[i + 2];
	const Gx = [
		-1,
		0,
		1,
		-2,
		0,
		2,
		-1,
		0,
		1
	];
	const Gy = [
		-1,
		-2,
		-1,
		0,
		0,
		0,
		1,
		2,
		1
	];
	const OFF = [
		-w - 1,
		-w,
		-w + 1,
		-1,
		0,
		1,
		w - 1,
		w,
		w + 1
	];
	const clamp8 = (v) => v < 0 ? 0 : v > 255 ? 255 : v;
	for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
		const p = y * w + x;
		let sx = 0, sy = 0;
		sx += lum[p + OFF[0]] * Gx[0];
		sy += lum[p + OFF[0]] * Gy[0];
		sx += lum[p + OFF[1]] * Gx[1];
		sy += lum[p + OFF[1]] * Gy[1];
		sx += lum[p + OFF[2]] * Gx[2];
		sy += lum[p + OFF[2]] * Gy[2];
		sx += lum[p + OFF[3]] * Gx[3];
		sy += lum[p + OFF[3]] * Gy[3];
		sx += lum[p + OFF[5]] * Gx[5];
		sy += lum[p + OFF[5]] * Gy[5];
		sx += lum[p + OFF[6]] * Gx[6];
		sy += lum[p + OFF[6]] * Gy[6];
		sx += lum[p + OFF[7]] * Gx[7];
		sy += lum[p + OFF[7]] * Gy[7];
		sx += lum[p + OFF[8]] * Gx[8];
		sy += lum[p + OFF[8]] * Gy[8];
		const outGray = clamp8(bias + (cx * sx + cy * sy) * SCALE);
		const o = p * 4;
		if (blend) {
			const delta = outGray - bias;
			data[o] = clamp8(src[o] + delta);
			data[o + 1] = clamp8(src[o + 1] + delta);
			data[o + 2] = clamp8(src[o + 2] + delta);
			data[o + 3] = src[o + 3];
		} else {
			data[o] = data[o + 1] = data[o + 2] = outGray;
			data[o + 3] = src[o + 3];
		}
	}
	for (let x = 0; x < w; x++) {
		let oTop = x * 4, oBot = ((h - 1) * w + x) * 4;
		data[oTop] = src[oTop];
		data[oTop + 1] = src[oTop + 1];
		data[oTop + 2] = src[oTop + 2];
		data[oTop + 3] = src[oTop + 3];
		data[oBot] = src[oBot];
		data[oBot + 1] = src[oBot + 1];
		data[oBot + 2] = src[oBot + 2];
		data[oBot + 3] = src[oBot + 3];
	}
	for (let y = 1; y < h - 1; y++) {
		let oL = y * w * 4, oR = (y * w + (w - 1)) * 4;
		data[oL] = src[oL];
		data[oL + 1] = src[oL + 1];
		data[oL + 2] = src[oL + 2];
		data[oL + 3] = src[oL + 3];
		data[oR] = src[oR];
		data[oR + 1] = src[oR + 1];
		data[oR + 2] = src[oR + 2];
		data[oR + 3] = src[oR + 3];
	}
	return imageData;
};
Factory.addGetterSetter(Node, "embossStrength", .5, getNumberValidator(), Factory.afterSetFilter);
Factory.addGetterSetter(Node, "embossWhiteLevel", .5, getNumberValidator(), Factory.afterSetFilter);
Factory.addGetterSetter(Node, "embossDirection", "top-left", void 0, Factory.afterSetFilter);
Factory.addGetterSetter(Node, "embossBlend", false, void 0, Factory.afterSetFilter);
function remap(fromValue, fromMin, fromMax, toMin, toMax) {
	const fromRange = fromMax - fromMin, toRange = toMax - toMin;
	if (fromRange === 0) return toMin + toRange / 2;
	if (toRange === 0) return toMin;
	let toValue = (fromValue - fromMin) / fromRange;
	toValue = toRange * toValue + toMin;
	return toValue;
}
const Enhance = function(imageData) {
	const data = imageData.data, nSubPixels = data.length;
	let rMin = data[0], rMax = rMin, r, gMin = data[1], gMax = gMin, g, bMin = data[2], bMax = bMin, b;
	const enhanceAmount = this.enhance();
	if (enhanceAmount === 0) return;
	for (let i = 0; i < nSubPixels; i += 4) {
		r = data[i + 0];
		if (r < rMin) rMin = r;
		else if (r > rMax) rMax = r;
		g = data[i + 1];
		if (g < gMin) gMin = g;
		else if (g > gMax) gMax = g;
		b = data[i + 2];
		if (b < bMin) bMin = b;
		else if (b > bMax) bMax = b;
	}
	if (rMax === rMin) {
		rMax = 255;
		rMin = 0;
	}
	if (gMax === gMin) {
		gMax = 255;
		gMin = 0;
	}
	if (bMax === bMin) {
		bMax = 255;
		bMin = 0;
	}
	let rGoalMax, rGoalMin, gGoalMax, gGoalMin, bGoalMax, bGoalMin;
	if (enhanceAmount > 0) {
		rGoalMax = rMax + enhanceAmount * (255 - rMax);
		rGoalMin = rMin - enhanceAmount * (rMin - 0);
		gGoalMax = gMax + enhanceAmount * (255 - gMax);
		gGoalMin = gMin - enhanceAmount * (gMin - 0);
		bGoalMax = bMax + enhanceAmount * (255 - bMax);
		bGoalMin = bMin - enhanceAmount * (bMin - 0);
	} else {
		const rMid = (rMax + rMin) * .5;
		rGoalMax = rMax + enhanceAmount * (rMax - rMid);
		rGoalMin = rMin + enhanceAmount * (rMin - rMid);
		const gMid = (gMax + gMin) * .5;
		gGoalMax = gMax + enhanceAmount * (gMax - gMid);
		gGoalMin = gMin + enhanceAmount * (gMin - gMid);
		const bMid = (bMax + bMin) * .5;
		bGoalMax = bMax + enhanceAmount * (bMax - bMid);
		bGoalMin = bMin + enhanceAmount * (bMin - bMid);
	}
	for (let i = 0; i < nSubPixels; i += 4) {
		data[i + 0] = remap(data[i + 0], rMin, rMax, rGoalMin, rGoalMax);
		data[i + 1] = remap(data[i + 1], gMin, gMax, gGoalMin, gGoalMax);
		data[i + 2] = remap(data[i + 2], bMin, bMax, bGoalMin, bGoalMax);
	}
};
Factory.addGetterSetter(Node, "enhance", 0, getNumberValidator(), Factory.afterSetFilter);
const Grayscale = function(imageData) {
	const data = imageData.data, len = data.length;
	for (let i = 0; i < len; i += 4) {
		const brightness = .34 * data[i] + .5 * data[i + 1] + .16 * data[i + 2];
		data[i] = brightness;
		data[i + 1] = brightness;
		data[i + 2] = brightness;
	}
};
Factory.addGetterSetter(Node, "hue", 0, getNumberValidator(), Factory.afterSetFilter);
Factory.addGetterSetter(Node, "saturation", 0, getNumberValidator(), Factory.afterSetFilter);
Factory.addGetterSetter(Node, "luminance", 0, getNumberValidator(), Factory.afterSetFilter);
const HSL = function(imageData) {
	const data = imageData.data, nPixels = data.length, v = 1, s = Math.pow(2, this.saturation()), h = Math.abs(this.hue() + 360) % 360, l = this.luminance() * 127;
	const vsu = v * s * Math.cos(h * Math.PI / 180), vsw = v * s * Math.sin(h * Math.PI / 180);
	const rr = .299 * v + .701 * vsu + .167 * vsw, rg = .587 * v - .587 * vsu + .33 * vsw, rb = .114 * v - .114 * vsu - .497 * vsw;
	const gr = .299 * v - .299 * vsu - .328 * vsw, gg = .587 * v + .413 * vsu + .035 * vsw, gb = .114 * v - .114 * vsu + .293 * vsw;
	const br = .299 * v - .3 * vsu + 1.25 * vsw, bg = .587 * v - .586 * vsu - 1.05 * vsw, bb = .114 * v + .886 * vsu - .2 * vsw;
	let r, g, b, a;
	for (let i = 0; i < nPixels; i += 4) {
		r = data[i + 0];
		g = data[i + 1];
		b = data[i + 2];
		a = data[i + 3];
		data[i + 0] = rr * r + rg * g + rb * b + l;
		data[i + 1] = gr * r + gg * g + gb * b + l;
		data[i + 2] = br * r + bg * g + bb * b + l;
		data[i + 3] = a;
	}
};
const HSV = function(imageData) {
	const data = imageData.data, nPixels = data.length, v = Math.pow(2, this.value()), s = Math.pow(2, this.saturation()), h = Math.abs(this.hue() + 360) % 360;
	const vsu = v * s * Math.cos(h * Math.PI / 180), vsw = v * s * Math.sin(h * Math.PI / 180);
	const rr = .299 * v + .701 * vsu + .167 * vsw, rg = .587 * v - .587 * vsu + .33 * vsw, rb = .114 * v - .114 * vsu - .497 * vsw;
	const gr = .299 * v - .299 * vsu - .328 * vsw, gg = .587 * v + .413 * vsu + .035 * vsw, gb = .114 * v - .114 * vsu + .293 * vsw;
	const br = .299 * v - .3 * vsu + 1.25 * vsw, bg = .587 * v - .586 * vsu - 1.05 * vsw, bb = .114 * v + .886 * vsu - .2 * vsw;
	for (let i = 0; i < nPixels; i += 4) {
		const r = data[i + 0];
		const g = data[i + 1];
		const b = data[i + 2];
		const a = data[i + 3];
		data[i + 0] = rr * r + rg * g + rb * b;
		data[i + 1] = gr * r + gg * g + gb * b;
		data[i + 2] = br * r + bg * g + bb * b;
		data[i + 3] = a;
	}
};
Factory.addGetterSetter(Node, "hue", 0, getNumberValidator(), Factory.afterSetFilter);
Factory.addGetterSetter(Node, "saturation", 0, getNumberValidator(), Factory.afterSetFilter);
Factory.addGetterSetter(Node, "value", 0, getNumberValidator(), Factory.afterSetFilter);
const Invert = function(imageData) {
	const data = imageData.data, len = data.length;
	for (let i = 0; i < len; i += 4) {
		data[i] = 255 - data[i];
		data[i + 1] = 255 - data[i + 1];
		data[i + 2] = 255 - data[i + 2];
	}
};
var ToPolar = function(src, dst, opt) {
	const srcPixels = src.data, dstPixels = dst.data, xSize = src.width, ySize = src.height, xMid = opt.polarCenterX || xSize / 2, yMid = opt.polarCenterY || ySize / 2;
	let rMax = Math.sqrt(xMid * xMid + yMid * yMid);
	let x = xSize - xMid;
	let y = ySize - yMid;
	const rad = Math.sqrt(x * x + y * y);
	rMax = rad > rMax ? rad : rMax;
	const rSize = ySize, tSize = xSize;
	const conversion = 360 / tSize * Math.PI / 180;
	for (let theta = 0; theta < tSize; theta += 1) {
		const sin = Math.sin(theta * conversion);
		const cos = Math.cos(theta * conversion);
		for (let radius = 0; radius < rSize; radius += 1) {
			x = Math.floor(xMid + rMax * radius / rSize * cos);
			y = Math.floor(yMid + rMax * radius / rSize * sin);
			let i = (y * xSize + x) * 4;
			const r = srcPixels[i + 0];
			const g = srcPixels[i + 1];
			const b = srcPixels[i + 2];
			const a = srcPixels[i + 3];
			i = (theta + radius * xSize) * 4;
			dstPixels[i + 0] = r;
			dstPixels[i + 1] = g;
			dstPixels[i + 2] = b;
			dstPixels[i + 3] = a;
		}
	}
};
var FromPolar = function(src, dst, opt) {
	const srcPixels = src.data, dstPixels = dst.data, xSize = src.width, ySize = src.height, xMid = opt.polarCenterX || xSize / 2, yMid = opt.polarCenterY || ySize / 2;
	let rMax = Math.sqrt(xMid * xMid + yMid * yMid);
	let x = xSize - xMid;
	let y = ySize - yMid;
	const rad = Math.sqrt(x * x + y * y);
	rMax = rad > rMax ? rad : rMax;
	const rSize = ySize, tSize = xSize, phaseShift = opt.polarRotation || 0;
	let x1, y1;
	for (x = 0; x < xSize; x += 1) for (y = 0; y < ySize; y += 1) {
		const dx = x - xMid;
		const dy = y - yMid;
		const radius = Math.sqrt(dx * dx + dy * dy) * rSize / rMax;
		let theta = (Math.atan2(dy, dx) * 180 / Math.PI + 360 + phaseShift) % 360;
		theta = theta * tSize / 360;
		x1 = Math.floor(theta);
		y1 = Math.floor(radius);
		let i = (y1 * xSize + x1) * 4;
		const r = srcPixels[i + 0];
		const g = srcPixels[i + 1];
		const b = srcPixels[i + 2];
		const a = srcPixels[i + 3];
		i = (y * xSize + x) * 4;
		dstPixels[i + 0] = r;
		dstPixels[i + 1] = g;
		dstPixels[i + 2] = b;
		dstPixels[i + 3] = a;
	}
};
const Kaleidoscope = function(imageData) {
	const xSize = imageData.width, ySize = imageData.height;
	let x, y, xoff, i, r, g, b, a, srcPos, dstPos;
	let power = Math.round(this.kaleidoscopePower());
	const angle = Math.round(this.kaleidoscopeAngle());
	const offset = Math.floor(xSize * (angle % 360) / 360);
	if (power < 1) return;
	const tempCanvas = Util.createCanvasElement();
	tempCanvas.width = xSize;
	tempCanvas.height = ySize;
	const scratchData = tempCanvas.getContext("2d").getImageData(0, 0, xSize, ySize);
	Util.releaseCanvas(tempCanvas);
	ToPolar(imageData, scratchData, {
		polarCenterX: xSize / 2,
		polarCenterY: ySize / 2
	});
	let minSectionSize = xSize / Math.pow(2, power);
	while (minSectionSize <= 8) {
		minSectionSize = minSectionSize * 2;
		power -= 1;
	}
	minSectionSize = Math.ceil(minSectionSize);
	let sectionSize = minSectionSize;
	let xStart = 0, xEnd = sectionSize, xDelta = 1;
	if (offset + minSectionSize > xSize) {
		xStart = sectionSize;
		xEnd = 0;
		xDelta = -1;
	}
	for (y = 0; y < ySize; y += 1) for (x = xStart; x !== xEnd; x += xDelta) {
		xoff = Math.round(x + offset) % xSize;
		srcPos = (xSize * y + xoff) * 4;
		r = scratchData.data[srcPos + 0];
		g = scratchData.data[srcPos + 1];
		b = scratchData.data[srcPos + 2];
		a = scratchData.data[srcPos + 3];
		dstPos = (xSize * y + x) * 4;
		scratchData.data[dstPos + 0] = r;
		scratchData.data[dstPos + 1] = g;
		scratchData.data[dstPos + 2] = b;
		scratchData.data[dstPos + 3] = a;
	}
	for (y = 0; y < ySize; y += 1) {
		sectionSize = Math.floor(minSectionSize);
		for (i = 0; i < power; i += 1) {
			for (x = 0; x < sectionSize + 1; x += 1) {
				srcPos = (xSize * y + x) * 4;
				r = scratchData.data[srcPos + 0];
				g = scratchData.data[srcPos + 1];
				b = scratchData.data[srcPos + 2];
				a = scratchData.data[srcPos + 3];
				dstPos = (xSize * y + sectionSize * 2 - x - 1) * 4;
				scratchData.data[dstPos + 0] = r;
				scratchData.data[dstPos + 1] = g;
				scratchData.data[dstPos + 2] = b;
				scratchData.data[dstPos + 3] = a;
			}
			sectionSize *= 2;
		}
	}
	FromPolar(scratchData, imageData, { polarRotation: 0 });
};
Factory.addGetterSetter(Node, "kaleidoscopePower", 2, getNumberValidator(), Factory.afterSetFilter);
Factory.addGetterSetter(Node, "kaleidoscopeAngle", 0, getNumberValidator(), Factory.afterSetFilter);
function pixelAt(idata, x, y) {
	let idx = (y * idata.width + x) * 4;
	const d = [];
	d.push(idata.data[idx++], idata.data[idx++], idata.data[idx++], idata.data[idx++]);
	return d;
}
function rgbDistance(p1, p2) {
	return Math.sqrt(Math.pow(p1[0] - p2[0], 2) + Math.pow(p1[1] - p2[1], 2) + Math.pow(p1[2] - p2[2], 2));
}
function rgbMean(pTab) {
	const m = [
		0,
		0,
		0
	];
	for (let i = 0; i < pTab.length; i++) {
		m[0] += pTab[i][0];
		m[1] += pTab[i][1];
		m[2] += pTab[i][2];
	}
	m[0] /= pTab.length;
	m[1] /= pTab.length;
	m[2] /= pTab.length;
	return m;
}
function backgroundMask(idata, threshold) {
	const rgbv_no = pixelAt(idata, 0, 0);
	const rgbv_ne = pixelAt(idata, idata.width - 1, 0);
	const rgbv_so = pixelAt(idata, 0, idata.height - 1);
	const rgbv_se = pixelAt(idata, idata.width - 1, idata.height - 1);
	const thres = threshold || 10;
	if (rgbDistance(rgbv_no, rgbv_ne) < thres && rgbDistance(rgbv_ne, rgbv_se) < thres && rgbDistance(rgbv_se, rgbv_so) < thres && rgbDistance(rgbv_so, rgbv_no) < thres) {
		const mean = rgbMean([
			rgbv_ne,
			rgbv_no,
			rgbv_se,
			rgbv_so
		]);
		const mask = [];
		for (let i = 0; i < idata.width * idata.height; i++) mask[i] = rgbDistance(mean, [
			idata.data[i * 4],
			idata.data[i * 4 + 1],
			idata.data[i * 4 + 2]
		]) < thres ? 0 : 255;
		return mask;
	}
}
function applyMask(idata, mask) {
	for (let i = 0; i < idata.width * idata.height; i++) idata.data[4 * i + 3] = mask[i];
}
function erodeMask(mask, sw, sh) {
	const weights = [
		1,
		1,
		1,
		1,
		0,
		1,
		1,
		1,
		1
	];
	const side = Math.round(Math.sqrt(weights.length));
	const halfSide = Math.floor(side / 2);
	const maskResult = [];
	for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) {
		const so = y * sw + x;
		let a = 0;
		for (let cy = 0; cy < side; cy++) for (let cx = 0; cx < side; cx++) {
			const scy = y + cy - halfSide;
			const scx = x + cx - halfSide;
			if (scy >= 0 && scy < sh && scx >= 0 && scx < sw) {
				const srcOff = scy * sw + scx;
				const wt = weights[cy * side + cx];
				a += mask[srcOff] * wt;
			}
		}
		maskResult[so] = a === 2040 ? 255 : 0;
	}
	return maskResult;
}
function dilateMask(mask, sw, sh) {
	const weights = [
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1
	];
	const side = Math.round(Math.sqrt(weights.length));
	const halfSide = Math.floor(side / 2);
	const maskResult = [];
	for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) {
		const so = y * sw + x;
		let a = 0;
		for (let cy = 0; cy < side; cy++) for (let cx = 0; cx < side; cx++) {
			const scy = y + cy - halfSide;
			const scx = x + cx - halfSide;
			if (scy >= 0 && scy < sh && scx >= 0 && scx < sw) {
				const srcOff = scy * sw + scx;
				const wt = weights[cy * side + cx];
				a += mask[srcOff] * wt;
			}
		}
		maskResult[so] = a >= 1020 ? 255 : 0;
	}
	return maskResult;
}
function smoothEdgeMask(mask, sw, sh) {
	const weights = [
		1 / 9,
		1 / 9,
		1 / 9,
		1 / 9,
		1 / 9,
		1 / 9,
		1 / 9,
		1 / 9,
		1 / 9
	];
	const side = Math.round(Math.sqrt(weights.length));
	const halfSide = Math.floor(side / 2);
	const maskResult = [];
	for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) {
		const so = y * sw + x;
		let a = 0;
		for (let cy = 0; cy < side; cy++) for (let cx = 0; cx < side; cx++) {
			const scy = y + cy - halfSide;
			const scx = x + cx - halfSide;
			if (scy >= 0 && scy < sh && scx >= 0 && scx < sw) {
				const srcOff = scy * sw + scx;
				const wt = weights[cy * side + cx];
				a += mask[srcOff] * wt;
			}
		}
		maskResult[so] = a;
	}
	return maskResult;
}
const Mask = function(imageData) {
	let mask = backgroundMask(imageData, this.threshold());
	if (mask) {
		mask = erodeMask(mask, imageData.width, imageData.height);
		mask = dilateMask(mask, imageData.width, imageData.height);
		mask = smoothEdgeMask(mask, imageData.width, imageData.height);
		applyMask(imageData, mask);
	}
	return imageData;
};
Factory.addGetterSetter(Node, "threshold", 0, getNumberValidator(), Factory.afterSetFilter);
const Noise = function(imageData) {
	const amount = this.noise() * 255, data = imageData.data, nPixels = data.length, half = amount / 2;
	for (let i = 0; i < nPixels; i += 4) {
		data[i + 0] += half - 2 * half * Math.random();
		data[i + 1] += half - 2 * half * Math.random();
		data[i + 2] += half - 2 * half * Math.random();
	}
};
Factory.addGetterSetter(Node, "noise", .2, getNumberValidator(), Factory.afterSetFilter);
const Pixelate = function(imageData) {
	let pixelSize = Math.ceil(this.pixelSize()), width = imageData.width, height = imageData.height, nBinsX = Math.ceil(width / pixelSize), nBinsY = Math.ceil(height / pixelSize), data = imageData.data;
	if (pixelSize <= 0) {
		Util.error("pixelSize value can not be <= 0");
		return;
	}
	for (let xBin = 0; xBin < nBinsX; xBin += 1) for (let yBin = 0; yBin < nBinsY; yBin += 1) {
		let red = 0;
		let green = 0;
		let blue = 0;
		let alpha = 0;
		const xBinStart = xBin * pixelSize;
		const xBinEnd = xBinStart + pixelSize;
		const yBinStart = yBin * pixelSize;
		const yBinEnd = yBinStart + pixelSize;
		let pixelsInBin = 0;
		for (let x = xBinStart; x < xBinEnd; x += 1) {
			if (x >= width) continue;
			for (let y = yBinStart; y < yBinEnd; y += 1) {
				if (y >= height) continue;
				const i = (width * y + x) * 4;
				red += data[i + 0];
				green += data[i + 1];
				blue += data[i + 2];
				alpha += data[i + 3];
				pixelsInBin += 1;
			}
		}
		red = red / pixelsInBin;
		green = green / pixelsInBin;
		blue = blue / pixelsInBin;
		alpha = alpha / pixelsInBin;
		for (let x = xBinStart; x < xBinEnd; x += 1) {
			if (x >= width) continue;
			for (let y = yBinStart; y < yBinEnd; y += 1) {
				if (y >= height) continue;
				const i = (width * y + x) * 4;
				data[i + 0] = red;
				data[i + 1] = green;
				data[i + 2] = blue;
				data[i + 3] = alpha;
			}
		}
	}
};
Factory.addGetterSetter(Node, "pixelSize", 8, getNumberValidator(), Factory.afterSetFilter);
const Posterize = function(imageData) {
	const levels = Math.round(this.levels() * 254) + 1, data = imageData.data, len = data.length, scale = 255 / levels;
	for (let i = 0; i < len; i += 1) data[i] = Math.floor(data[i] / scale) * scale;
};
Factory.addGetterSetter(Node, "levels", .5, getNumberValidator(), Factory.afterSetFilter);
const RGB = function(imageData) {
	const data = imageData.data, nPixels = data.length, red = this.red(), green = this.green(), blue = this.blue();
	for (let i = 0; i < nPixels; i += 4) {
		const brightness = (.34 * data[i] + .5 * data[i + 1] + .16 * data[i + 2]) / 255;
		data[i] = brightness * red;
		data[i + 1] = brightness * green;
		data[i + 2] = brightness * blue;
		data[i + 3] = data[i + 3];
	}
};
Factory.addGetterSetter(Node, "red", 0, function(val) {
	this._filterUpToDate = false;
	if (val > 255) return 255;
	else if (val < 0) return 0;
	else return Math.round(val);
});
Factory.addGetterSetter(Node, "green", 0, function(val) {
	this._filterUpToDate = false;
	if (val > 255) return 255;
	else if (val < 0) return 0;
	else return Math.round(val);
});
Factory.addGetterSetter(Node, "blue", 0, RGBComponent, Factory.afterSetFilter);
const RGBA = function(imageData) {
	const data = imageData.data, nPixels = data.length, red = this.red(), green = this.green(), blue = this.blue(), alpha = this.alpha();
	for (let i = 0; i < nPixels; i += 4) {
		const ia = 1 - alpha;
		data[i] = red * alpha + data[i] * ia;
		data[i + 1] = green * alpha + data[i + 1] * ia;
		data[i + 2] = blue * alpha + data[i + 2] * ia;
	}
};
Factory.addGetterSetter(Node, "red", 0, function(val) {
	this._filterUpToDate = false;
	if (val > 255) return 255;
	else if (val < 0) return 0;
	else return Math.round(val);
});
Factory.addGetterSetter(Node, "green", 0, function(val) {
	this._filterUpToDate = false;
	if (val > 255) return 255;
	else if (val < 0) return 0;
	else return Math.round(val);
});
Factory.addGetterSetter(Node, "blue", 0, RGBComponent, Factory.afterSetFilter);
Factory.addGetterSetter(Node, "alpha", 1, function(val) {
	this._filterUpToDate = false;
	if (val > 1) return 1;
	else if (val < 0) return 0;
	else return val;
});
const Sepia = function(imageData) {
	const data = imageData.data, nPixels = data.length;
	for (let i = 0; i < nPixels; i += 4) {
		const r = data[i + 0];
		const g = data[i + 1];
		const b = data[i + 2];
		data[i + 0] = Math.min(255, r * .393 + g * .769 + b * .189);
		data[i + 1] = Math.min(255, r * .349 + g * .686 + b * .168);
		data[i + 2] = Math.min(255, r * .272 + g * .534 + b * .131);
	}
};
const Solarize = function(imageData) {
	const threshold = 128;
	const d = imageData.data;
	for (let i = 0; i < d.length; i += 4) {
		const r = d[i], g = d[i + 1], b = d[i + 2];
		if (.2126 * r + .7152 * g + .0722 * b >= threshold) {
			d[i] = 255 - r;
			d[i + 1] = 255 - g;
			d[i + 2] = 255 - b;
		}
	}
	return imageData;
};
const Threshold = function(imageData) {
	const level = this.threshold() * 255, data = imageData.data, len = data.length;
	for (let i = 0; i < len; i += 1) data[i] = data[i] < level ? 0 : 255;
};
Factory.addGetterSetter(Node, "threshold", .5, getNumberValidator(), Factory.afterSetFilter);
const Konva = Konva$1.Util._assign(Konva$1, {
	Arc,
	Arrow,
	Circle,
	Ellipse,
	Image,
	Label,
	Tag,
	Line,
	Path,
	Rect,
	RegularPolygon,
	Ring,
	Sprite,
	Star,
	Text,
	TextPath,
	Transformer,
	Wedge,
	Filters: {
		Blur,
		Brightness,
		Brighten,
		Contrast,
		Emboss,
		Enhance,
		Grayscale,
		HSL,
		HSV,
		Invert,
		Kaleidoscope,
		Mask,
		Noise,
		Pixelate,
		Posterize,
		RGB,
		RGBA,
		Sepia,
		Solarize,
		Threshold
	}
});
var lib_default = Konva;
var DEFAULT_USER = Object.freeze({
	name: "Default SuperDoc user",
	email: null
});
var SuperDoc = class extends require_eventemitter3.import_eventemitter3.default {
	static {
		this.allowedTypes = [
			require_DocxZipper.DOCX,
			require_DocxZipper.PDF,
			require_DocxZipper.HTML
		];
	}
	#destroyed = false;
	#mountWrapper = null;
	constructor(config) {
		super();
		this.config = {
			superdocId: null,
			selector: "#superdoc",
			documentMode: "editing",
			role: "editor",
			document: {},
			documents: [],
			format: null,
			editorExtensions: [],
			colors: [],
			user: {
				name: null,
				email: null
			},
			users: [],
			modules: {},
			permissionResolver: null,
			licenseKey: void 0,
			telemetry: { enabled: true },
			title: "SuperDoc",
			conversations: [],
			isInternal: false,
			comments: { visible: false },
			trackChanges: { visible: false },
			toolbar: null,
			toolbarGroups: [
				"left",
				"center",
				"right"
			],
			toolbarIcons: {},
			toolbarTexts: {},
			uiDisplayFallbackFont: "Arial, Helvetica, sans-serif",
			isDev: false,
			disablePiniaDevtools: false,
			onEditorBeforeCreate: () => null,
			onEditorCreate: () => null,
			onEditorDestroy: () => null,
			onContentError: () => null,
			onReady: () => null,
			onCommentsUpdate: () => null,
			onAwarenessUpdate: () => null,
			onLocked: () => null,
			onPdfDocumentReady: () => null,
			onSidebarToggle: () => null,
			onCollaborationReady: () => null,
			onEditorUpdate: () => null,
			onCommentsListChange: () => null,
			onException: () => null,
			onListDefinitionsChange: () => null,
			onPaginationUpdate: () => null,
			onTransaction: () => null,
			onFontsResolved: null,
			onTrackedChangeBubbleAccept: null,
			onTrackedChangeBubbleReject: null,
			handleImageUpload: null,
			disableContextMenu: false,
			viewOptions: { layout: "print" },
			useLayoutEngine: true
		};
		if (!config.selector) throw new Error("SuperDoc: selector is required");
		const container = typeof config.selector === "string" ? document.querySelector(config.selector) : config.selector;
		if (!(container instanceof HTMLElement)) throw new Error("SuperDoc: selector must be a valid CSS selector string or DOM element");
		this.#init(config, container);
	}
	async #init(config, container) {
		this.config = {
			...this.config,
			...config
		};
		if (!this.config.comments || typeof this.config.comments !== "object") this.config.comments = { visible: false };
		else if (typeof this.config.comments.visible !== "boolean") this.config.comments.visible = false;
		if (!this.config.trackChanges || typeof this.config.trackChanges !== "object") this.config.trackChanges = { visible: false };
		else if (typeof this.config.trackChanges.visible !== "boolean") this.config.trackChanges.visible = false;
		const isWebLayout = this.config.viewOptions?.layout === "web";
		const isSemanticFlow = this.config.layoutEngineOptions?.flowMode === "semantic";
		if (isWebLayout && this.config.useLayoutEngine && !isSemanticFlow) {
			console.warn("[SuperDoc] Web layout uses PM fallback unless layoutEngineOptions.flowMode is set to 'semantic'. Automatically disabling layout engine.");
			this.config.useLayoutEngine = false;
		}
		if (!isWebLayout && isSemanticFlow) {
			console.warn("[SuperDoc] flowMode 'semantic' is only valid with web layout. Coercing to 'paginated'.");
			this.config.layoutEngineOptions.flowMode = "paginated";
		}
		const incomingUser = this.config.user;
		if (!incomingUser || typeof incomingUser !== "object") this.config.user = { ...DEFAULT_USER };
		else {
			this.config.user = {
				...DEFAULT_USER,
				...incomingUser
			};
			if (!this.config.user.name) this.config.user.name = DEFAULT_USER.name;
		}
		if (!this.config.layoutEngineOptions) this.config.layoutEngineOptions = {};
		if (!this.config.layoutEngineOptions.trackedChanges) {
			const isViewingMode = this.config.documentMode === "viewing";
			const viewingTrackedChangesVisible = isViewingMode && this.config.trackChanges?.visible === true;
			this.config.layoutEngineOptions.trackedChanges = {
				mode: isViewingMode ? viewingTrackedChangesVisible ? "review" : "original" : "review",
				enabled: true
			};
		}
		if (!this.config.layoutEngineOptions.virtualization) this.config.layoutEngineOptions.virtualization = {
			enabled: true,
			window: 5,
			overscan: 1
		};
		this.config.modules = this.config.modules || {};
		if (!Object.prototype.hasOwnProperty.call(this.config.modules, "comments")) this.config.modules.comments = {};
		this.config.colors = shuffleArray(this.config.colors);
		this.userColorMap = /* @__PURE__ */ new Map();
		this.colorIndex = 0;
		this.version = "1.18.0";
		this.#log("🦋 [superdoc] Using SuperDoc version:", this.version);
		this.superdocId = config.superdocId || require_uuid.v4_default();
		this.colors = this.config.colors;
		this.#initDocuments();
		await this.#initCollaboration(this.config.modules);
		if (this.#destroyed) {
			this.#cleanupCollaboration();
			return;
		}
		if (this.config.cspNonce) this.#patchNaiveUIStyles();
		this.#initVueApp();
		this.#initListeners();
		this.#initWhiteboard();
		this.user = this.config.user;
		this.users = this.config.users || [];
		this.socket = null;
		this.isDev = this.config.isDev || false;
		this.activeEditor = null;
		this.comments = [];
		this.#mountWrapper = document.createElement("div");
		this.#mountWrapper.style.display = "contents";
		container.appendChild(this.#mountWrapper);
		this.app.mount(this.#mountWrapper);
		this.readyEditors = 0;
		this.isLocked = this.config.isLocked || false;
		this.lockedBy = this.config.lockedBy || null;
		this.#addToolbar();
	}
	#initWhiteboard() {
		const enabled = (this.config.modules?.whiteboard ?? {}).enabled ?? false;
		this.whiteboard = new Whiteboard({
			Renderer: lib_default,
			superdoc: this,
			enabled
		});
		this.emit("whiteboard:init", { whiteboard: this.whiteboard });
	}
	get requiredNumberOfEditors() {
		return this.superdocStore.documents.filter((d) => d.type === require_DocxZipper.DOCX).length;
	}
	get state() {
		return {
			documents: this.superdocStore.documents,
			users: this.users
		};
	}
	get element() {
		if (typeof this.config.selector === "string") return document.querySelector(this.config.selector);
		return this.config.selector;
	}
	#patchNaiveUIStyles() {
		const cspNonce = this.config.cspNonce;
		const originalCreateElement = document.createElement;
		document.createElement = function(tagName) {
			const element = originalCreateElement.call(this, tagName);
			if (tagName.toLowerCase() === "style") element.setAttribute("nonce", cspNonce);
			return element;
		};
	}
	#initDocuments() {
		const doc = this.config.document;
		const hasDocumentConfig = !!doc && typeof doc === "object" && Object.keys(this.config.document)?.length;
		const hasDocumentUrl = !!doc && typeof doc === "string" && doc.length > 0;
		const hasDocumentFile = !!doc && typeof File === "function" && doc instanceof File;
		const hasDocumentBlob = !!doc && doc instanceof Blob && !(doc instanceof File);
		const hasListOfDocuments = this.config.documents && this.config.documents?.length;
		if (hasDocumentConfig && hasListOfDocuments) console.warn("🦋 [superdoc] You can only provide one of document or documents");
		if (hasDocumentConfig) {
			const normalized = normalizeDocumentEntry(this.config.document);
			this.config.documents = [{
				id: require_uuid.v4_default(),
				...normalized
			}];
		} else if (hasDocumentUrl) this.config.documents = [{
			id: require_uuid.v4_default(),
			type: require_DocxZipper.DOCX,
			url: this.config.document,
			name: "document.docx"
		}];
		else if (hasDocumentFile) {
			const normalized = normalizeDocumentEntry(this.config.document);
			this.config.documents = [{
				id: require_uuid.v4_default(),
				...normalized
			}];
		} else if (hasDocumentBlob) {
			const normalized = normalizeDocumentEntry(this.config.document);
			this.config.documents = [{
				id: require_uuid.v4_default(),
				...normalized
			}];
		}
		if (Array.isArray(this.config.documents) && this.config.documents.length > 0) this.config.documents = this.config.documents.map((d) => {
			const normalized = normalizeDocumentEntry(d);
			if (!normalized || typeof normalized !== "object") return normalized;
			const existingId = typeof normalized === "object" && "id" in normalized && normalized.id || d && typeof d === "object" && "id" in d && d.id;
			return {
				...normalized,
				id: existingId || require_uuid.v4_default()
			};
		});
	}
	#initVueApp() {
		const { app, pinia, superdocStore, commentsStore, highContrastModeStore } = createSuperdocVueApp({ disablePiniaDevtools: Boolean(this.config.disablePiniaDevtools) });
		this.app = app;
		this.pinia = pinia;
		this.app.config.globalProperties.$config = this.config;
		this.app.config.globalProperties.$documentMode = this.config.documentMode;
		this.app.config.globalProperties.$superdoc = this;
		this.superdocStore = superdocStore;
		this.commentsStore = commentsStore;
		this.highContrastModeStore = highContrastModeStore;
		if (typeof this.superdocStore.setExceptionHandler === "function") this.superdocStore.setExceptionHandler((payload) => this.emit("exception", payload));
		this.superdocStore.init(this.config);
		const commentsModuleConfig = this.config.modules.comments;
		this.commentsStore.init(commentsModuleConfig && commentsModuleConfig !== false ? commentsModuleConfig : {});
		if (this.isCollaborative) initCollaborationComments(this);
		this.#syncViewingVisibility();
	}
	#initListeners() {
		this.on("editorBeforeCreate", this.config.onEditorBeforeCreate);
		this.on("editorCreate", this.config.onEditorCreate);
		this.on("editorDestroy", this.config.onEditorDestroy);
		this.on("ready", this.config.onReady);
		this.on("comments-update", this.config.onCommentsUpdate);
		this.on("awareness-update", this.config.onAwarenessUpdate);
		this.on("locked", this.config.onLocked);
		this.on("pdf:document-ready", this.config.onPdfDocumentReady);
		this.on("sidebar-toggle", this.config.onSidebarToggle);
		this.on("collaboration-ready", this.config.onCollaborationReady);
		this.on("editor-update", this.config.onEditorUpdate);
		this.on("content-error", this.onContentError);
		this.on("exception", this.config.onException);
		this.on("list-definitions-change", this.config.onListDefinitionsChange);
		this.on("pagination-update", this.config.onPaginationUpdate);
		if (this.config.onFontsResolved) this.on("fonts-resolved", this.config.onFontsResolved);
	}
	async #initCollaboration({ collaboration: collaborationModuleConfig, comments: commentsConfig = {} } = {}) {
		if (!collaborationModuleConfig) return this.config.documents;
		this.isCollaborative = true;
		const { ydoc: externalYdoc, provider: externalProvider } = collaborationModuleConfig;
		if (externalYdoc && externalProvider) {
			this.ydoc = require_vue.markRaw(externalYdoc);
			this.provider = require_vue.markRaw(externalProvider);
			if (!this.config.user.color) {
				const palette = this.colors.length > 0 ? this.colors : [
					"#FF6B6B",
					"#4ECDC4",
					"#45B7D1",
					"#FFA07A",
					"#98D8C8",
					"#F7DC6F",
					"#BB8FCE",
					"#85C1E2",
					"#F1948A",
					"#82E0AA",
					"#F8C471",
					"#AED6F1",
					"#D7BDE2",
					"#A3E4D7",
					"#F0B27A",
					"#AEB6BF",
					"#E74C3C",
					"#2ECC71",
					"#3498DB",
					"#E67E22",
					"#1ABC9C",
					"#9B59B6",
					"#34495E",
					"#F39C12"
				];
				const userKey = this.config.user.email || this.config.user.name || "";
				let hash = 5381;
				for (let i = 0; i < userKey.length; i++) hash = (hash << 5) + hash ^ userKey.charCodeAt(i);
				this.config.user.color = palette[Math.abs(hash) % palette.length];
			}
			setupAwarenessHandler(externalProvider, this, this.config.user);
			if (!this.config.documents || this.config.documents.length === 0) this.config.documents = [{
				id: require_uuid.v4_default(),
				type: require_DocxZipper.DOCX,
				name: "document.docx"
			}];
			this.config.documents.forEach((doc) => {
				doc.ydoc = externalYdoc;
				doc.provider = externalProvider;
				doc.role = this.config.role;
			});
			initCollaborationComments(this);
			return this.config.documents;
		}
		if (collaborationModuleConfig.providerType === "hocuspocus") this.config.socket = new __hocuspocus_provider.HocuspocusProviderWebsocket({ url: collaborationModuleConfig.url });
		const processedDocuments = makeDocumentsCollaborative(this);
		if (commentsConfig.useInternalExternalComments && !commentsConfig.suppressInternalExternalComments) {
			const { ydoc: sdYdoc, provider: sdProvider } = initSuperdocYdoc(this);
			this.ydoc = require_vue.markRaw(sdYdoc);
			this.provider = require_vue.markRaw(sdProvider);
		} else {
			this.ydoc = require_vue.markRaw(processedDocuments[0].ydoc);
			this.provider = require_vue.markRaw(processedDocuments[0].provider);
		}
		initCollaborationComments(this);
		return processedDocuments;
	}
	addSharedUser(user) {
		if (this.users.some((u) => u.email === user.email)) return;
		this.users.push(user);
	}
	removeSharedUser(email) {
		this.users = this.users.filter((u) => u.email !== email);
	}
	onContentError({ error, editor }) {
		const { documentId } = editor.options;
		const doc = this.superdocStore.documents.find((d) => d.id === documentId);
		this.config.onContentError({
			error,
			editor,
			documentId: doc.id,
			file: doc.data
		});
	}
	broadcastPdfDocumentReady() {
		this.emit("pdf:document-ready");
	}
	broadcastReady() {
		if (this.readyEditors === this.requiredNumberOfEditors) this.emit("ready", { superdoc: this });
	}
	broadcastEditorBeforeCreate(editor) {
		this.emit("editorBeforeCreate", { editor });
	}
	broadcastEditorCreate(editor) {
		this.readyEditors++;
		this.broadcastReady();
		this.emit("editorCreate", { editor });
	}
	broadcastEditorDestroy() {
		this.emit("editorDestroy");
	}
	broadcastSidebarToggle(isOpened) {
		this.emit("sidebar-toggle", isOpened);
	}
	#log(...args) {
		(console.debug ? console.debug : console.log)("🦋 🦸‍♀️ [superdoc]", ...args);
	}
	setActiveEditor(editor) {
		this.activeEditor = editor;
		if (this.toolbar) {
			this.activeEditor.toolbar = this.toolbar;
			this.toolbar.setActiveEditor(editor);
		}
	}
	toggleRuler() {
		this.config.rulers = !this.config.rulers;
		this.superdocStore.documents.forEach((doc) => {
			doc.rulers = this.config.rulers;
		});
	}
	canPerformPermission({ permission, role = this.config.role, isInternal = this.config.isInternal, comment = null, trackedChange = null } = {}) {
		if (!permission) return false;
		let resolvedComment = comment ?? trackedChange?.comment ?? null;
		const commentId = trackedChange?.commentId || trackedChange?.id;
		if (!resolvedComment && commentId && this.commentsStore?.getComment) {
			const storeComment = this.commentsStore.getComment(commentId);
			resolvedComment = storeComment?.getValues ? storeComment.getValues() : storeComment;
		}
		return isAllowed(permission, role, isInternal, {
			superdoc: this,
			currentUser: this.config.user,
			comment: resolvedComment ?? null,
			trackedChange: trackedChange ?? null
		});
	}
	#addToolbar() {
		const moduleConfig = this.config.modules?.toolbar || {};
		this.toolbarElement = this.config.modules?.toolbar?.selector || this.config.toolbar;
		this.toolbar = null;
		const excludeItems = [...moduleConfig.excludeItems || []];
		if (!this.config.rulers || this.config.viewOptions?.layout === "web") excludeItems.push("ruler");
		this.toolbar = new require_src.SuperToolbar({
			selector: this.toolbarElement || null,
			isDev: this.isDev || false,
			toolbarGroups: this.config.modules?.toolbar?.groups || this.config.toolbarGroups,
			role: this.config.role,
			icons: this.config.modules?.toolbar?.icons || this.config.toolbarIcons,
			texts: this.config.modules?.toolbar?.texts || this.config.toolbarTexts,
			fonts: this.config.modules?.toolbar?.fonts || null,
			hideButtons: this.config.modules?.toolbar?.hideButtons ?? true,
			responsiveToContainer: this.config.modules?.toolbar?.responsiveToContainer ?? false,
			documentMode: this.config.documentMode,
			superdoc: this,
			aiApiKey: this.config.modules?.ai?.apiKey,
			aiEndpoint: this.config.modules?.ai?.endpoint,
			uiDisplayFallbackFont: this.config.uiDisplayFallbackFont,
			...moduleConfig,
			excludeItems
		});
		this.toolbar.on("superdoc-command", this.onToolbarCommand.bind(this));
		this.toolbar.on("exception", this.config.onException);
		this.once("editorCreate", () => this.toolbar.updateToolbarState());
	}
	addCommentsList(element) {
		if (!this.config?.modules?.comments || this.config.role === "viewer") return;
		if (element) this.config.modules.comments.element = element;
		this.commentsList = new SuperComments(this.config.modules?.comments, this);
		if (this.config.onCommentsListChange) this.config.onCommentsListChange({ isRendered: true });
	}
	removeCommentsList() {
		if (this.commentsList) {
			this.commentsList.close();
			this.commentsList = null;
			if (this.config.onCommentsListChange) this.config.onCommentsListChange({ isRendered: false });
		}
	}
	setDisableContextMenu(disabled = true) {
		const nextValue = Boolean(disabled);
		if (this.config.disableContextMenu === nextValue) return;
		this.config.disableContextMenu = nextValue;
		this.superdocStore?.documents?.forEach((doc) => {
			const presentationEditor = doc.getPresentationEditor?.();
			if (presentationEditor?.setContextMenuDisabled) presentationEditor.setContextMenuDisabled(nextValue);
			const editor = doc.getEditor?.();
			if (editor?.setOptions) editor.setOptions({ disableContextMenu: nextValue });
		});
	}
	onToolbarCommand({ item, argument }) {
		if (item.command === "setDocumentMode") this.setDocumentMode(argument);
		else if (item.command === "setZoom") this.superdocStore.activeZoom = argument;
	}
	setDocumentMode(type) {
		if (!type) return;
		type = type.toLowerCase();
		this.config.documentMode = type;
		this.#syncViewingVisibility();
		const types = {
			viewing: () => this.#setModeViewing(),
			editing: () => this.#setModeEditing(),
			suggesting: () => this.#setModeSuggesting()
		};
		if (types[type]) types[type]();
	}
	#applyDocumentMode(doc, mode) {
		const presentationEditor = typeof doc.getPresentationEditor === "function" ? doc.getPresentationEditor() : null;
		if (presentationEditor) {
			presentationEditor.setDocumentMode(mode);
			return;
		}
		const editor = typeof doc.getEditor === "function" ? doc.getEditor() : null;
		if (editor) editor.setDocumentMode(mode);
	}
	setTrackedChangesPreferences(preferences) {
		const normalized = preferences && Object.keys(preferences).length ? { ...preferences } : void 0;
		if (!this.config.layoutEngineOptions) this.config.layoutEngineOptions = {};
		this.config.layoutEngineOptions.trackedChanges = normalized;
		this.superdocStore?.documents?.forEach((doc) => {
			const presentationEditor = typeof doc.getPresentationEditor === "function" ? doc.getPresentationEditor() : null;
			if (presentationEditor?.setTrackedChangesOverrides) presentationEditor.setTrackedChangesOverrides(normalized);
		});
	}
	#setModeEditing() {
		if (this.config.role !== "editor") return this.#setModeSuggesting();
		if (this.superdocStore.documents.length > 0) {
			const firstEditor = this.superdocStore.documents[0]?.getEditor();
			if (firstEditor) this.setActiveEditor(firstEditor);
		}
		this.setTrackedChangesPreferences({
			mode: "review",
			enabled: true
		});
		this.superdocStore.documents.forEach((doc) => {
			doc.restoreComments();
			this.#applyDocumentMode(doc, "editing");
		});
		if (this.toolbar) {
			this.toolbar.documentMode = "editing";
			this.toolbar.updateToolbarState();
		}
	}
	#setModeSuggesting() {
		if (!["editor", "suggester"].includes(this.config.role)) return this.#setModeViewing();
		if (this.superdocStore.documents.length > 0) {
			const firstEditor = this.superdocStore.documents[0]?.getEditor();
			if (firstEditor) this.setActiveEditor(firstEditor);
		}
		this.setTrackedChangesPreferences({
			mode: "review",
			enabled: true
		});
		this.superdocStore.documents.forEach((doc) => {
			doc.restoreComments();
			this.#applyDocumentMode(doc, "suggesting");
		});
		if (this.toolbar) {
			this.toolbar.documentMode = "suggesting";
			this.toolbar.updateToolbarState();
		}
	}
	#setModeViewing() {
		this.toolbar.activeEditor = null;
		const commentsVisible = this.config.comments?.visible === true;
		const trackChangesVisible = this.config.trackChanges?.visible === true;
		this.setTrackedChangesPreferences(trackChangesVisible ? {
			mode: "review",
			enabled: true
		} : {
			mode: "original",
			enabled: true
		});
		if (!commentsVisible && !trackChangesVisible) this.commentsStore?.clearEditorCommentPositions?.();
		this.superdocStore.documents.forEach((doc) => {
			if (commentsVisible || trackChangesVisible) doc.restoreComments();
			else doc.removeComments();
			this.#applyDocumentMode(doc, "viewing");
		});
		if (this.toolbar) {
			this.toolbar.documentMode = "viewing";
			this.toolbar.updateToolbarState();
		}
	}
	#syncViewingVisibility() {
		const commentsVisible = this.config.comments?.visible === true;
		const trackChangesVisible = this.config.trackChanges?.visible === true;
		const isViewingMode = this.config.documentMode === "viewing";
		const shouldRenderCommentsInViewing = commentsVisible || trackChangesVisible;
		if (this.commentsStore?.setViewingVisibility) this.commentsStore.setViewingVisibility({
			documentMode: this.config.documentMode,
			commentsVisible,
			trackChangesVisible
		});
		const docs = this.superdocStore?.documents;
		if (Array.isArray(docs) && docs.length > 0) docs.forEach((doc) => {
			const presentationEditor = typeof doc.getPresentationEditor === "function" ? doc.getPresentationEditor() : null;
			if (presentationEditor?.setViewingCommentOptions) presentationEditor.setViewingCommentOptions({
				emitCommentPositionsInViewing: isViewingMode && shouldRenderCommentsInViewing,
				enableCommentsInViewing: isViewingMode && commentsVisible
			});
		});
	}
	search(text) {
		return this.activeEditor?.commands.search(text);
	}
	goToSearchResult(match) {
		return this.activeEditor?.commands.goToSearchResult(match);
	}
	getZoom() {
		return this.superdocStore?.activeZoom ?? 100;
	}
	setZoom(percent) {
		if (typeof percent !== "number" || !Number.isFinite(percent) || percent <= 0) {
			console.warn("[SuperDoc] setZoom expects a positive number representing percentage");
			return;
		}
		if (this.superdocStore) this.superdocStore.activeZoom = percent;
		if (this.toolbar && typeof this.toolbar.setZoom === "function") this.toolbar.setZoom(percent);
		this.emit("zoomChange", { zoom: percent });
	}
	setLocked(lock = true) {
		this.config.documents.forEach((doc) => {
			const metaMap = doc.ydoc.getMap("meta");
			doc.ydoc.transact(() => {
				metaMap.set("locked", lock);
				metaMap.set("lockedBy", this.user);
			});
		});
	}
	getHTML(options = {}) {
		const editors = [];
		this.superdocStore.documents.forEach((doc) => {
			const editor = doc.getEditor();
			if (editor) editors.push(editor);
		});
		return editors.map((editor) => editor.getHTML(options));
	}
	lockSuperdoc(isLocked = false, lockedBy) {
		this.isLocked = isLocked;
		this.lockedBy = lockedBy;
		this.#log("🦋 [superdoc] Locking superdoc:", isLocked, lockedBy, "\n\n\n");
		this.emit("locked", {
			isLocked,
			lockedBy
		});
	}
	async export({ exportType = ["docx"], commentsType = "external", exportedName, additionalFiles = [], additionalFileNames = [], isFinalDoc = false, triggerDownload = true, fieldsHighlightColor = null } = {}) {
		const baseFileName = exportedName ? cleanName(exportedName) : cleanName(this.config.title);
		const docxFiles = await this.exportEditorsToDOCX({
			commentsType,
			isFinalDoc,
			fieldsHighlightColor
		});
		const blobsToZip = [...additionalFiles];
		const filenames = [...additionalFileNames];
		if (exportType.includes("docx")) docxFiles.forEach((blob) => {
			blobsToZip.push(blob);
			filenames.push(`${baseFileName}.docx`);
		});
		if (blobsToZip.length === 1) {
			if (triggerDownload) return createDownload(blobsToZip[0], baseFileName, exportType[0]);
			return blobsToZip[0];
		}
		const zip = await require_zipper.createZip(blobsToZip, filenames);
		if (triggerDownload) return createDownload(zip, baseFileName, "zip");
		return zip;
	}
	async exportEditorsToDOCX({ commentsType, isFinalDoc, fieldsHighlightColor } = {}) {
		const comments = [];
		if (commentsType !== "clean") {
			if (this.commentsStore && typeof this.commentsStore.translateCommentsForExport === "function") comments.push(...this.commentsStore.translateCommentsForExport());
		}
		const docxPromises = this.superdocStore.documents.map(async (doc) => {
			if (!doc || doc.type !== "application/vnd.openxmlformats-officedocument.wordprocessingml.document") return null;
			const editor = typeof doc.getEditor === "function" ? doc.getEditor() : null;
			const fallbackDocx = () => {
				if (!doc.data) return null;
				if (doc.data.type && doc.data.type !== "application/vnd.openxmlformats-officedocument.wordprocessingml.document") return null;
				return doc.data;
			};
			if (!editor) return fallbackDocx();
			try {
				const exported = await editor.exportDocx({
					isFinalDoc,
					comments,
					commentsType,
					fieldsHighlightColor
				});
				if (exported) return exported;
			} catch (error) {
				this.emit("exception", {
					error,
					document: doc
				});
			}
			return fallbackDocx();
		});
		return (await Promise.all(docxPromises)).filter(Boolean);
	}
	async #triggerCollaborationSaves() {
		this.#log("🦋 [superdoc] Triggering collaboration saves");
		return new Promise((resolve) => {
			this.superdocStore.documents.forEach((doc, index) => {
				this.#log(`Before reset - Doc ${index}: pending = ${this.pendingCollaborationSaves}`);
				this.pendingCollaborationSaves = 0;
				if (doc.ydoc) {
					this.pendingCollaborationSaves++;
					this.#log(`After increment - Doc ${index}: pending = ${this.pendingCollaborationSaves}`);
					const metaMap = doc.ydoc.getMap("meta");
					metaMap.observe((event) => {
						if (event.changes.keys.has("immediate-save-finished")) {
							this.pendingCollaborationSaves--;
							if (this.pendingCollaborationSaves <= 0) resolve();
						}
					});
					metaMap.set("immediate-save", true);
				}
			});
			this.#log(`FINAL pending = ${this.pendingCollaborationSaves}, but we have ${this.superdocStore.documents.filter((d) => d.ydoc).length} docs!`);
		});
	}
	async save() {
		const savePromises = [this.#triggerCollaborationSaves()];
		this.#log("🦋 [superdoc] Saving superdoc");
		const result = await Promise.all(savePromises);
		this.#log("🦋 [superdoc] Save complete:", result);
		return result;
	}
	#cleanupCollaboration() {
		this.config.socket?.cancelWebsocketRetry();
		this.config.socket?.disconnect();
		this.config.socket?.destroy();
		this.ydoc?.destroy();
		this.provider?.disconnect();
		this.provider?.destroy();
		this.config.documents.forEach((doc) => {
			doc.provider?.disconnect();
			doc.provider?.destroy();
			doc.ydoc?.destroy();
		});
	}
	destroy() {
		this.#destroyed = true;
		if (this.app) {
			this.#log("[superdoc] Unmounting app");
			this.superdocStore.reset();
			this.app.unmount();
			this.removeAllListeners();
			delete this.app.config.globalProperties.$config;
			delete this.app.config.globalProperties.$superdoc;
		}
		this.#cleanupCollaboration();
		if (this.#mountWrapper) {
			this.#mountWrapper.remove();
			this.#mountWrapper = null;
		}
	}
	focus() {
		if (this.activeEditor) this.activeEditor.focus();
		else this.superdocStore.documents.find((doc) => {
			const editor = doc.getEditor();
			if (editor) editor.focus();
		});
	}
	setHighContrastMode(isHighContrast) {
		if (!this.activeEditor) return;
		this.activeEditor.setHighContrastMode(isHighContrast);
		this.highContrastModeStore.setHighContrastMode(isHighContrast);
	}
};
exports.AnnotatorHelpers = require_src.AnnotatorHelpers;
exports.BlankDOCX = require_blank_docx.blank_default;
exports.DOCX = require_DocxZipper.DOCX;
exports.Editor = require_src.Editor;
exports.Extensions = require_src.Extensions;
exports.HTML = require_DocxZipper.HTML;
exports.PDF = require_DocxZipper.PDF;
exports.SectionHelpers = require_src.SectionHelpers;
exports.SuperConverter = require_SuperConverter.SuperConverter;
exports.SuperDoc = SuperDoc;
exports.compareVersions = compareVersions;
exports.createZip = require_zipper.createZip;
Object.defineProperty(exports, "fieldAnnotationHelpers", {
	enumerable: true,
	get: function() {
		return require_src.fieldAnnotationHelpers_exports;
	}
});
exports.getFileObject = require_src.getFileObject;
exports.getRichTextExtensions = require_src.getRichTextExtensions;
exports.getSchemaIntrospection = getSchemaIntrospection;
exports.registeredHandlers = require_SuperConverter.registeredHandlers;
Object.defineProperty(exports, "superEditorHelpers", {
	enumerable: true,
	get: function() {
		return require_SuperConverter.helpers_exports;
	}
});
Object.defineProperty(exports, "trackChangesHelpers", {
	enumerable: true,
	get: function() {
		return require_src.trackChangesHelpers_exports;
	}
});
