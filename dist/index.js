import { Fragment, computed, createBlock, createCommentVNode, createElementBlock, createElementVNode, createStaticVNode, createTextVNode, createVNode, defineComponent, guardReactiveProps, inject, mergeModels, mergeProps, nextTick, normalizeClass, normalizeProps, normalizeStyle, onBeforeUnmount, onMounted, openBlock, provide, ref, renderList, renderSlot, resolveComponent, resolveDynamicComponent, shallowRef, toDisplayString, unref, useAttrs, useId, useModel, useSlots, useTemplateRef, vModelCheckbox, vModelDynamic, vModelRadio, vModelSelect, vModelText, watch, withCtx, withDirectives, withModifiers } from "vue";
// \0plugin-vue:export-helper
var _plugin_vue_export_helper_default = (sfc, props) => {
	const target = sfc.__vccOpts || sfc;
	for (const [key, val] of props) target[key] = val;
	return target;
};
// src/internal/BackLinkIcon.vue
var _sfc_main$3 = {};
var _hoisted_1$68 = {
	width: "24",
	height: "24",
	fill: "none",
	"aria-hidden": "true"
};
function _sfc_render$3(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$68, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		d: "M6 7V14.5C6 16.8 8.2 19 10.5 19C12.8 19 15 16.8 15 14.5V6M10.709 9.7L15 5.414L19.291 9.7",
		stroke: "currentcolor",
		"stroke-width": "2"
	}, null, -1)])]);
}
var BackLinkIcon_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$3, [["render", _sfc_render$3]]);
// src/Accordion.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$67 = ["open"];
var _hoisted_2$51 = ["id"];
var _hoisted_3$38 = { class: "dads-accordion__content" };
var _hoisted_4$31 = { style: { "margin-bottom": "1lh" } };
var _hoisted_5$24 = ["href"];
// src/Accordion.vue
var Accordion_default = /*@__PURE__*/ defineComponent({
	__name: "Accordion",
	props: /*@__PURE__*/ mergeModels({
		heading: {},
		headingLevel: { default: 3 },
		backLink: {
			type: Boolean,
			default: false
		}
	}, {
		"open": {
			type: Boolean,
			default: false
		},
		"openModifiers": {}
	}),
	emits: ["update:open"],
	setup(__props) {
		const open = useModel(__props, "open");
		const id = useId();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("details", {
				class: "dads-accordion",
				open: open.value,
				onToggle: _cache[0] || (_cache[0] = ($event) => open.value = $event.currentTarget.open)
			}, [createElementVNode("summary", {
				id: `${unref(id)}-summary`,
				class: "dads-accordion__summary"
			}, [_cache[1] || (_cache[1] = createElementVNode("span", { class: "dads-accordion__icon" }, [createElementVNode("svg", {
				class: "dads-accordion__icon-svg",
				width: "24",
				height: "24",
				viewBox: "0 0 24 24",
				"aria-hidden": "true"
			}, [createElementVNode("path", {
				d: "M3.3 7.3L12 16L20.7 7.3",
				fill: "none",
				stroke: "currentcolor",
				"stroke-width": "2"
			})])], -1)), (openBlock(), createBlock(resolveDynamicComponent(`h${__props.headingLevel}`), null, {
				default: withCtx(() => [createTextVNode(toDisplayString(__props.heading), 1)]),
				_: 1
			}))], 8, _hoisted_2$51), createElementVNode("div", _hoisted_3$38, [__props.backLink ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createElementVNode("div", _hoisted_4$31, [renderSlot(_ctx.$slots, "default")]), createElementVNode("a", {
				class: "dads-accordion__back-link",
				href: `#${unref(id)}-summary`
			}, [createVNode(BackLinkIcon_default, { class: "dads-accordion__back-link-icon" }), createTextVNode(" 「" + toDisplayString(__props.heading) + "」の先頭に戻る ", 1)], 8, _hoisted_5$24)], 64)) : renderSlot(_ctx.$slots, "default", {}, void 0, void 0, 1)])], 40, _hoisted_1$67);
		};
	}
});
// src/Blockquote.vue
var _sfc_main$2 = {};
var _hoisted_1$66 = { class: "dads-blockquote" };
function _sfc_render$2(_ctx, _cache) {
	return openBlock(), createElementBlock("blockquote", _hoisted_1$66, [renderSlot(_ctx.$slots, "default")]);
}
var Blockquote_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$2, [["render", _sfc_render$2]]);
// src/Breadcrumb.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$65 = ["aria-labelledby"];
var _hoisted_2$50 = ["id"];
var _hoisted_3$37 = { class: "dads-breadcrumb__list" };
var _hoisted_4$30 = {
	key: 0,
	class: "dads-breadcrumb__item",
	"aria-current": "page"
};
var _hoisted_5$23 = {
	key: 1,
	class: "dads-breadcrumb__item"
};
var _hoisted_6$20 = ["href"];
var _hoisted_7$16 = {
	key: 0,
	class: "dads-breadcrumb__link-icon",
	width: "16",
	height: "16",
	viewBox: "0 0 16 16",
	"aria-hidden": "true"
};
// src/Breadcrumb.vue
var Breadcrumb_default = /*@__PURE__*/ defineComponent({
	__name: "Breadcrumb",
	props: {
		items: {},
		home: {
			type: Boolean,
			default: false
		},
		label: { default: "現在位置" },
		showLabel: {
			type: Boolean,
			default: false
		}
	},
	setup(__props) {
		const id = useId();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("nav", {
				class: "dads-breadcrumb",
				"aria-labelledby": `${unref(id)}-label`
			}, [createElementVNode("span", {
				id: `${unref(id)}-label`,
				class: normalizeClass(__props.showLabel ? "dads-breadcrumb__label" : "dads-u-visually-hidden")
			}, toDisplayString(__props.label), 11, _hoisted_2$50), createElementVNode("p", _hoisted_3$37, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.items, (item, i) => {
				return openBlock(), createElementBlock(Fragment, { key: i }, [i === __props.items.length - 1 ? (openBlock(), createElementBlock("span", _hoisted_4$30, toDisplayString(item.label), 1)) : (openBlock(), createElementBlock("span", _hoisted_5$23, [createElementVNode("a", {
					class: "dads-breadcrumb__link",
					href: item.href
				}, [__props.home && i === 0 ? (openBlock(), createElementBlock("svg", _hoisted_7$16, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
					d: "M3 13L3 6L8 2L13 6V13H9V9H7V13H3Z",
					fill: "currentcolor"
				}, null, -1)])])) : createCommentVNode("", true), createTextVNode(" " + toDisplayString(item.label), 1)], 8, _hoisted_6$20), _cache[1] || (_cache[1] = createElementVNode("span", { class: "dads-breadcrumb__separator" }, [createElementVNode("svg", {
					class: "dads-breadcrumb__separator-icon",
					width: "12",
					height: "12",
					viewBox: "0 0 12 12",
					"aria-hidden": "true"
				}, [createElementVNode("path", {
					d: "M4.5 11L4 10.5L8 6.5L4 2.5L4.5 2L9 6.5L4.5 11Z",
					fill: "currentcolor"
				})])], -1))]))], 64);
			}), 128))])], 8, _hoisted_1$65);
		};
	}
});
// src/Button.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$64 = [
	"href",
	"role",
	"aria-disabled",
	"data-type",
	"data-size"
];
var _hoisted_2$49 = [
	"disabled",
	"data-type",
	"data-size"
];
// src/Button.vue
var Button_default = /*@__PURE__*/ defineComponent({
	__name: "Button",
	props: {
		variant: { default: "solid-fill" },
		size: { default: "md" },
		disabled: {
			type: Boolean,
			default: false
		},
		href: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return __props.href !== void 0 ? (openBlock(), createElementBlock("a", {
				key: 0,
				class: "dads-button",
				href: __props.disabled ? void 0 : __props.href,
				role: __props.disabled ? "link" : void 0,
				"aria-disabled": __props.disabled ? "true" : void 0,
				"data-type": __props.variant,
				"data-size": __props.size
			}, [renderSlot(_ctx.$slots, "default")], 8, _hoisted_1$64)) : (openBlock(), createElementBlock("button", {
				key: 1,
				type: "button",
				class: "dads-button",
				disabled: __props.disabled,
				"data-type": __props.variant,
				"data-size": __props.size
			}, [renderSlot(_ctx.$slots, "default")], 8, _hoisted_2$49));
		};
	}
});
// src/date.ts
var formatDate = (date) => date ? [
	String(date.getFullYear()).padStart(4, "0"),
	String(date.getMonth() + 1).padStart(2, "0"),
	String(date.getDate()).padStart(2, "0")
].join("-") : "";
/** 2月30日のように、ない日付ならnull */
function parseDate(text) {
	const match = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(text ?? "");
	if (!match) return null;
	const [year, month, day] = match.slice(1).map(Number);
	const date = new Date(2e3, month - 1, day);
	date.setFullYear(year, month - 1, day);
	return date.getMonth() === month - 1 && date.getDate() === day ? date : null;
}
// src/internal/custom-elements.ts
/**
* カスタム要素を使う部品で、要素を作る前に呼ぶ。
* Safari（WebKit）では、ページの中で一度も customElements に触れないうちに作った要素は、
* あとからスクリプトを読み込んでも動き始めない
*/
function prepareCustomElements() {
	globalThis.customElements?.get("dads-");
}
// src/Calendar.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$63 = ["min-date", "max-date"];
var _hoisted_2$48 = { class: "dads-calendar__controls" };
var _hoisted_3$36 = { class: "dads-calendar__navigation" };
var _hoisted_4$29 = {
	class: "dads-calendar__table",
	role: "grid",
	"data-js-calendar-table": ""
};
var _hoisted_5$22 = { class: "dads-calendar__footer" };
var cellTemplate = "<template data-js-cell-template><td class=\"dads-calendar__data-cell\" role=\"gridcell\"><button class=\"dads-calendar__date\" type=\"button\" data-js-date-button></button></td></template>";
// src/Calendar.vue
var Calendar_default = /*@__PURE__*/ defineComponent({
	__name: "Calendar",
	props: /*@__PURE__*/ mergeModels({
		min: {},
		max: {}
	}, {
		"modelValue": {},
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props) {
		/** 選んだ日付。YYYY-MM-DD。選んでいなければ空文字 */
		const value = useModel(__props, "modelValue");
		prepareCustomElements();
		const element = useTemplateRef("element");
		const ready = ref(false);
		let shown = "";
		onMounted(async () => {
			await import("lav-css/components/calendar.js");
			await import("lav-css/components/calendar-motion.js");
			ready.value = true;
		});
		const toKey = (date) => `${date ?? ""}/${__props.min}/${__props.max}`;
		watch([ready, () => toKey(value.value)], ([, next]) => {
			if (!ready.value || !element.value || next === shown) return;
			shown = next;
			const date = parseDate(value.value);
			element.value.setSelectedDate(date);
			if (date) element.value.setDisplayMonth(date.getFullYear(), date.getMonth());
		}, { flush: "post" });
		function handleSelect({ detail }) {
			const next = formatDate(detail.date);
			shown = toKey(next);
			value.value = next;
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("dads-calendar", {
				ref_key: "element",
				ref: element,
				class: "dads-calendar",
				role: "application",
				"min-date": ready.value ? __props.min : void 0,
				"max-date": ready.value ? __props.max : void 0,
				onDateSelected: handleSelect
			}, [
				_cache[6] || (_cache[6] = createElementVNode("div", { class: "dads-u-visually-hidden" }, [createElementVNode("h2", {
					"data-js-calendar-heading": "",
					"aria-live": "polite"
				})], -1)),
				createElementVNode("div", _hoisted_2$48, [_cache[3] || (_cache[3] = createStaticVNode("<span class=\"dads-select\"><span class=\"dads-select__control\"><select class=\"dads-select__select\" data-size=\"sm\" aria-label=\"年\" data-js-year-select></select><svg class=\"dads-select__chevron\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 17L3 8L4 7L12 15L20 7L21 8L12 17Z\" fill=\"currentcolor\"></path></svg></span></span>", 1)), createElementVNode("div", _hoisted_3$36, [
					createVNode(Button_default, {
						class: "dads-calendar__nav-button",
						variant: "outline",
						size: "sm",
						"data-js-prev-month-button": ""
					}, {
						default: withCtx(() => [..._cache[0] || (_cache[0] = [createElementVNode("svg", {
							width: "16",
							height: "16",
							viewBox: "0 0 16 16",
							role: "img",
							"aria-label": "前の月"
						}, [createElementVNode("path", {
							d: "m5.27 8 5.33-5.33-.93-.94L3.4 8l6.27 6.27.93-.94L5.27 8Z",
							fill: "currentcolor"
						})], -1)])]),
						_: 1
					}),
					_cache[2] || (_cache[2] = createElementVNode("p", {
						class: "dads-calendar__current-month",
						"data-js-current-month": ""
					}, null, -1)),
					createVNode(Button_default, {
						class: "dads-calendar__nav-button",
						variant: "outline",
						size: "sm",
						"data-js-next-month-button": ""
					}, {
						default: withCtx(() => [..._cache[1] || (_cache[1] = [createElementVNode("svg", {
							width: "16",
							height: "16",
							viewBox: "0 0 16 16",
							role: "img",
							"aria-label": "次の月"
						}, [createElementVNode("path", {
							d: "m6 1.73-.93.94L10.4 8l-5.33 5.33.93.94L12.27 8 6 1.73Z",
							fill: "currentcolor"
						})], -1)])]),
						_: 1
					})
				])]),
				createElementVNode("table", _hoisted_4$29, [createElementVNode("thead", null, [createElementVNode("tr", null, [(openBlock(), createElementBlock(Fragment, null, renderList([
					"日",
					"月",
					"火",
					"水",
					"木",
					"金",
					"土"
				], (day) => {
					return createElementVNode("th", {
						key: day,
						class: "dads-calendar__header-cell",
						scope: "col"
					}, toDisplayString(day), 1);
				}), 64))])]), createElementVNode("tbody", {
					"data-js-calendar-tbody": "",
					innerHTML: cellTemplate
				})]),
				createElementVNode("div", _hoisted_5$22, [createVNode(Button_default, {
					variant: "text",
					size: "sm",
					"data-js-delete-button": ""
				}, {
					default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode("削除", -1)])]),
					_: 1
				}), createVNode(Button_default, {
					variant: "outline",
					size: "sm",
					"data-js-today-button": ""
				}, {
					default: withCtx(() => [..._cache[5] || (_cache[5] = [createTextVNode("今日", -1)])]),
					_: 1
				})])
			], 40, _hoisted_1$63);
		};
	}
});
// src/CardExample1.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$62 = ["href"];
var _hoisted_2$47 = {
	key: 0,
	class: "dads-card-example-1__image"
};
var _hoisted_3$35 = { class: "dads-card-example-1__main" };
// src/CardExample1.vue
var CardExample1_default = /*@__PURE__*/ defineComponent({
	__name: "CardExample1",
	props: {
		href: {},
		heading: {},
		headingLevel: { default: 2 }
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("a", {
				class: "dads-card-example-1",
				href: __props.href
			}, [_ctx.$slots.icon ? (openBlock(), createElementBlock("div", _hoisted_2$47, [renderSlot(_ctx.$slots, "icon")])) : createCommentVNode("", true), createElementVNode("div", _hoisted_3$35, [(openBlock(), createBlock(resolveDynamicComponent(`h${__props.headingLevel}`), null, {
				default: withCtx(() => [createTextVNode(toDisplayString(__props.heading), 1)]),
				_: 1
			})), createElementVNode("p", null, [renderSlot(_ctx.$slots, "default")])])], 8, _hoisted_1$62);
		};
	}
});
// src/CardExample2.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$61 = { class: "dads-card-example-2" };
var _hoisted_2$46 = { class: "dads-card-example-2__main" };
var _hoisted_3$34 = { class: "dads-card-example-2__main-header" };
var _hoisted_4$28 = {
	key: 0,
	class: "dads-card-example-2__function"
};
var _hoisted_5$21 = { class: "dads-card-example-2__contents" };
var _hoisted_6$19 = { class: "dads-card-example-2__links" };
var _hoisted_7$15 = ["href"];
var _hoisted_8$11 = { class: "dads-card-example-2__image" };
// src/CardExample2.vue
var CardExample2_default = /*@__PURE__*/ defineComponent({
	__name: "CardExample2",
	props: {
		heading: {},
		headingLevel: { default: 2 },
		image: {},
		link: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$61, [createElementVNode("div", _hoisted_2$46, [
				createElementVNode("div", _hoisted_3$34, [(openBlock(), createBlock(resolveDynamicComponent(`h${__props.headingLevel}`), { class: "dads-card-example-2__heading" }, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.heading), 1)]),
					_: 1
				})), _ctx.$slots.menu ? (openBlock(), createElementBlock("div", _hoisted_4$28, [renderSlot(_ctx.$slots, "menu")])) : createCommentVNode("", true)]),
				createElementVNode("p", _hoisted_5$21, [renderSlot(_ctx.$slots, "default")]),
				__props.link ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [_cache[0] || (_cache[0] = createElementVNode("div", { class: "dads-card-example-2__divider" }, null, -1)), createElementVNode("div", _hoisted_6$19, [createElementVNode("a", {
					class: "dads-card-example-2__learn-more",
					href: __props.link.href
				}, toDisplayString(__props.link.label), 9, _hoisted_7$15)])], 64)) : createCommentVNode("", true)
			]), createElementVNode("div", _hoisted_8$11, [createElementVNode("img", mergeProps(__props.image, { class: "dads-card-example-2__image-img" }), null, 16)])]);
		};
	}
});
// src/CardExample3.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$60 = { class: "dads-card-example-3" };
var _hoisted_2$45 = { class: "dads-card-example-3__main" };
var _hoisted_3$33 = { class: "dads-card-example-3__main-header" };
var _hoisted_4$27 = { class: "dads-card-example-3__heading" };
var _hoisted_5$20 = ["href"];
var _hoisted_6$18 = {
	key: 0,
	class: "dads-card-example-3__label"
};
var _hoisted_7$14 = { class: "dads-card-example-3__contents" };
var _hoisted_8$10 = {
	key: 0,
	class: "dads-card-example-3__sub"
};
var _hoisted_9$9 = {
	key: 0,
	class: "dads-card-example-3__contents"
};
var _hoisted_10$6 = {
	key: 1,
	class: "dads-card-example-3__actions"
};
// src/CardExample3.vue
var CardExample3_default = /*@__PURE__*/ defineComponent({
	__name: "CardExample3",
	props: {
		href: {},
		heading: {},
		headingLevel: { default: 2 },
		label: {},
		avatar: {},
		image: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$60, [createElementVNode("div", _hoisted_2$45, [createElementVNode("div", _hoisted_3$33, [createElementVNode("div", _hoisted_4$27, [(openBlock(), createBlock(resolveDynamicComponent(`h${__props.headingLevel}`), { class: "dads-card-example-3__title" }, {
				default: withCtx(() => [createElementVNode("a", {
					class: "dads-link",
					href: __props.href
				}, toDisplayString(__props.heading), 9, _hoisted_5$20)]),
				_: 1
			})), __props.label ? (openBlock(), createElementBlock("span", _hoisted_6$18, toDisplayString(__props.label), 1)) : createCommentVNode("", true)]), __props.avatar ? (openBlock(), createElementBlock("img", mergeProps({
				key: 0,
				width: "64",
				height: "64"
			}, __props.avatar, { class: "dads-card-example-3__avatar" }), null, 16)) : createCommentVNode("", true)]), createElementVNode("div", _hoisted_7$14, [createElementVNode("p", null, [renderSlot(_ctx.$slots, "default")])])]), __props.image || _ctx.$slots.actions ? (openBlock(), createElementBlock("div", _hoisted_8$10, [__props.image ? (openBlock(), createElementBlock("div", _hoisted_9$9, [createElementVNode("p", null, [createElementVNode("img", normalizeProps(guardReactiveProps(__props.image)), null, 16)])])) : createCommentVNode("", true), _ctx.$slots.actions ? (openBlock(), createElementBlock("ul", _hoisted_10$6, [renderSlot(_ctx.$slots, "actions")])) : createCommentVNode("", true)])) : createCommentVNode("", true)]);
		};
	}
});
// src/CardExample4.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$59 = { class: "dads-card-example-4" };
var _hoisted_2$44 = {
	key: 0,
	class: "dads-card-example-4__function"
};
var _hoisted_3$32 = { class: "dads-card-example-4__contents" };
var _hoisted_4$26 = {
	key: 1,
	class: "dads-card-example-4__actions"
};
// src/CardExample4.vue
var CardExample4_default = /*@__PURE__*/ defineComponent({
	__name: "CardExample4",
	props: {
		heading: {},
		headingLevel: { default: 2 }
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$59, [
				(openBlock(), createBlock(resolveDynamicComponent(`h${__props.headingLevel}`), { class: "dads-card-example-4__heading" }, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.heading), 1)]),
					_: 1
				})),
				_ctx.$slots.menu ? (openBlock(), createElementBlock("div", _hoisted_2$44, [renderSlot(_ctx.$slots, "menu")])) : createCommentVNode("", true),
				createElementVNode("div", _hoisted_3$32, [renderSlot(_ctx.$slots, "default")]),
				_ctx.$slots.actions ? (openBlock(), createElementBlock("ul", _hoisted_4$26, [renderSlot(_ctx.$slots, "actions")])) : createCommentVNode("", true)
			]);
		};
	}
});
// src/CardExample5.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$58 = { class: "dads-card-example-5" };
var _hoisted_2$43 = ["href"];
var _hoisted_3$31 = { class: "dads-card-example-5__image-label" };
var _hoisted_4$25 = { class: "dads-card-example-5__month" };
var _hoisted_5$19 = { class: "dads-card-example-5__date" };
var _hoisted_6$17 = {
	key: 0,
	class: "dads-card-example-5__label"
};
var _hoisted_7$13 = { class: "dads-card-example-5__title" };
var _hoisted_8$9 = { class: "dads-card-example-5__sub" };
var _hoisted_9$8 = { class: "dads-card-example-5__contents" };
var _hoisted_10$5 = {
	key: 0,
	class: "dads-card-example-5__actions"
};
// src/CardExample5.vue
var CardExample5_default = /*@__PURE__*/ defineComponent({
	__name: "CardExample5",
	props: {
		href: {},
		heading: {},
		headingLevel: { default: 2 },
		image: {},
		month: {},
		day: {},
		label: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$58, [createElementVNode("a", {
				class: "dads-card-example-5__link",
				href: __props.href
			}, [(openBlock(), createBlock(resolveDynamicComponent(`h${__props.headingLevel}`), { class: "dads-card-example-5__heading" }, {
				default: withCtx(() => [
					createElementVNode("img", mergeProps(__props.image, { class: "dads-card-example-5__image-img" }), null, 16),
					createElementVNode("span", _hoisted_3$31, [createElementVNode("span", _hoisted_4$25, toDisplayString(__props.month) + "月", 1), createElementVNode("span", _hoisted_5$19, [createTextVNode(toDisplayString(__props.day), 1), _cache[0] || (_cache[0] = createElementVNode("span", { class: "dads-u-visually-hidden" }, "日", -1))])]),
					__props.label ? (openBlock(), createElementBlock("span", _hoisted_6$17, toDisplayString(__props.label), 1)) : createCommentVNode("", true),
					createElementVNode("b", _hoisted_7$13, toDisplayString(__props.heading), 1)
				]),
				_: 1
			}))], 8, _hoisted_2$43), createElementVNode("div", _hoisted_8$9, [createElementVNode("div", _hoisted_9$8, [renderSlot(_ctx.$slots, "default")]), _ctx.$slots.actions ? (openBlock(), createElementBlock("ul", _hoisted_10$5, [renderSlot(_ctx.$slots, "actions")])) : createCommentVNode("", true)])]);
		};
	}
});
// src/CardExample6.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$57 = { class: "dads-card-example-6" };
var _hoisted_2$42 = { class: "dads-card-example-6__main" };
var _hoisted_3$30 = ["for"];
var _hoisted_4$24 = { class: "dads-card-example-6__contents" };
var _hoisted_5$18 = { class: "dads-card-example-6__image" };
var _hoisted_6$16 = { class: "dads-card-example-6__checkbox" };
var _hoisted_7$12 = {
	class: "dads-checkbox",
	"data-size": "sm"
};
var _hoisted_8$8 = { class: "dads-checkbox__checkbox" };
var _hoisted_9$7 = [
	"id",
	"name",
	"value",
	"disabled"
];
// src/CardExample6.vue
var CardExample6_default = /*@__PURE__*/ defineComponent({
	__name: "CardExample6",
	props: /*@__PURE__*/ mergeModels({
		heading: {},
		headingLevel: { default: 2 },
		image: {},
		name: {},
		value: {},
		disabled: { type: Boolean }
	}, {
		"modelValue": {
			type: Boolean,
			default: false
		},
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props) {
		const checked = useModel(__props, "modelValue");
		const id = useId();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$57, [createElementVNode("div", _hoisted_2$42, [(openBlock(), createBlock(resolveDynamicComponent(`h${__props.headingLevel}`), { class: "dads-card-example-6__heading" }, {
				default: withCtx(() => [createElementVNode("label", { for: `${unref(id)}-input` }, toDisplayString(__props.heading), 9, _hoisted_3$30)]),
				_: 1
			})), createElementVNode("p", _hoisted_4$24, [renderSlot(_ctx.$slots, "default")])]), createElementVNode("div", _hoisted_5$18, [createElementVNode("span", _hoisted_6$16, [createElementVNode("span", _hoisted_7$12, [createElementVNode("span", _hoisted_8$8, [withDirectives(createElementVNode("input", {
				id: `${unref(id)}-input`,
				"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => checked.value = $event),
				class: "dads-checkbox__input",
				type: "checkbox",
				name: __props.name,
				value: __props.value,
				disabled: __props.disabled
			}, null, 8, _hoisted_9$7), [[vModelCheckbox, checked.value]])])])]), createElementVNode("img", mergeProps(__props.image, { class: "dads-card-example-6__image-img" }), null, 16)])]);
		};
	}
});
// src/internal/mirror.ts
/**
* lav-cssのスクリプトが書き換える属性や文字を見張り、変わったら知らせる。
* 開閉の動きはlav-css側が持つので、Vue側の値はそれに合わせる
*/
function mirror(node, options, onchange) {
	const observer = new MutationObserver(onchange);
	observer.observe(node, options);
	return () => observer.disconnect();
}
// src/Carousel.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$56 = {
	key: 0,
	class: "dads-carousel-single"
};
var _hoisted_2$41 = [
	"src",
	"width",
	"height",
	"alt"
];
var _hoisted_3$29 = ["aria-labelledby", "aria-label"];
var _hoisted_4$23 = { class: "dads-carousel__inner" };
var _hoisted_5$17 = ["id"];
var _hoisted_6$15 = { class: "dads-carousel__panels" };
var _hoisted_7$11 = { class: "dads-carousel__panel-set" };
var _hoisted_8$7 = {
	class: "dads-carousel__main",
	"aria-live": "polite",
	"aria-atomic": "true"
};
var _hoisted_9$6 = {
	class: "dads-carousel__main-panel",
	"data-js-main-panel": ""
};
var _hoisted_10$4 = ["href"];
var _hoisted_11$4 = {
	class: "dads-carousel__image-container",
	"data-js-main-images": ""
};
var _hoisted_12$3 = [
	"src",
	"width",
	"height",
	"alt"
];
var _hoisted_13$3 = { class: "dads-carousel__next" };
var _hoisted_14$2 = {
	type: "button",
	"data-js-next-button": ""
};
var _hoisted_15 = {
	class: "dads-carousel__next-image-container",
	"data-js-next-image-container": ""
};
var _hoisted_16 = [
	"src",
	"width",
	"height"
];
var _hoisted_17 = { class: "dads-carousel__controls" };
var _hoisted_18 = {
	class: "dads-carousel__step-nav",
	role: "tablist",
	"aria-label": "スライド選択"
};
var _hoisted_19 = {
	class: "dads-carousel__step dads-carousel__number",
	type: "button",
	role: "tab"
};
var _hoisted_20 = { class: "dads-carousel__others dads-disclosure" };
var _hoisted_21 = { class: "dads-carousel__others-content dads-disclosure__content" };
var _hoisted_22 = { "data-js-slide-container": "" };
var _hoisted_23 = {
	class: "dads-carousel__number dads-carousel__panel-number",
	"aria-hidden": "true"
};
var _hoisted_24 = { class: "dads-carousel__main" };
var _hoisted_25 = ["href"];
var _hoisted_26 = { class: "dads-u-visually-hidden" };
var _hoisted_27 = { class: "dads-carousel__image-container" };
var _hoisted_28 = [
	"src",
	"width",
	"height",
	"alt"
];
// src/Carousel.vue
var Carousel_default = /*@__PURE__*/ defineComponent({
	__name: "Carousel",
	props: /*@__PURE__*/ mergeModels({
		heading: {},
		label: {},
		slides: {}
	}, {
		"index": { default: 0 },
		"indexModifiers": {}
	}),
	emits: ["update:index"],
	setup(__props) {
		/** 今の画像の番号。0から数える */
		const index = useModel(__props, "index");
		prepareCustomElements();
		const id = useId();
		const element = useTemplateRef("element");
		const slidesKey = computed(() => JSON.stringify(__props.slides));
		const load = () => Promise.all([import("lav-css/components/carousel.js"), import("lav-css/components/carousel-motion.js")]);
		onMounted(load);
		const readNumber = (carousel) => carousel.querySelector("[data-js-current-number]");
		const readIndex = (carousel) => Number(readNumber(carousel).textContent) - 1;
		async function sync() {
			const carousel = element.value;
			if (!carousel) return;
			const next = index.value;
			await load();
			if (carousel.isConnected && next !== readIndex(carousel)) carousel.goTo(next);
		}
		watch(index, sync, { flush: "post" });
		watch(element, (carousel, _, onCleanup) => {
			if (!carousel) return;
			sync();
			onCleanup(mirror(readNumber(carousel), { childList: true }, () => {
				index.value = readIndex(carousel);
			}));
		}, { flush: "post" });
		return (_ctx, _cache) => {
			return __props.slides.length === 1 ? (openBlock(), createElementBlock("div", _hoisted_1$56, [(openBlock(), createBlock(resolveDynamicComponent(__props.slides[0].href ? "a" : "div"), {
				class: "dads-carousel-single__link",
				href: __props.slides[0].href
			}, {
				default: withCtx(() => [createElementVNode("img", {
					class: "dads-carousel-single__image",
					src: __props.slides[0].src,
					width: __props.slides[0].width,
					height: __props.slides[0].height,
					alt: __props.slides[0].alt
				}, null, 8, _hoisted_2$41)]),
				_: 1
			}, 8, ["href"]))])) : __props.slides.length ? (openBlock(), createElementBlock("dads-carousel", {
				ref_key: "element",
				ref: element,
				key: slidesKey.value,
				class: "dads-carousel",
				"breakpoint-rem": "64",
				role: "region",
				"aria-labelledby": __props.heading ? `${unref(id)}-heading` : void 0,
				"aria-label": __props.heading ? void 0 : __props.label,
				"data-js-unit": "スライド"
			}, [createElementVNode("div", _hoisted_4$23, [
				__props.heading ? (openBlock(), createElementBlock("h2", {
					key: 0,
					id: `${unref(id)}-heading`,
					class: "dads-carousel__heading"
				}, toDisplayString(__props.heading), 9, _hoisted_5$17)) : createCommentVNode("", true),
				createElementVNode("div", _hoisted_6$15, [createElementVNode("div", _hoisted_7$11, [
					_cache[2] || (_cache[2] = createElementVNode("p", {
						class: "dads-carousel__number dads-carousel__panel-number",
						"aria-current": "true",
						"aria-hidden": "true",
						"data-js-current-number": ""
					}, " 1 ", -1)),
					createElementVNode("div", _hoisted_8$7, [createElementVNode("div", _hoisted_9$6, [createElementVNode("a", {
						class: "dads-carousel__main-link",
						href: __props.slides[0].href,
						"data-js-main-link": ""
					}, [_cache[0] || (_cache[0] = createElementVNode("span", {
						class: "dads-u-visually-hidden",
						"data-js-main-label": ""
					}, "スライド1", -1)), createElementVNode("div", _hoisted_11$4, [createElementVNode("img", {
						src: __props.slides[0].src,
						width: __props.slides[0].width,
						height: __props.slides[0].height,
						alt: __props.slides[0].alt
					}, null, 8, _hoisted_12$3)])], 8, _hoisted_10$4)])]),
					createElementVNode("p", _hoisted_13$3, [createElementVNode("button", _hoisted_14$2, [createElementVNode("span", _hoisted_15, [createElementVNode("img", {
						src: __props.slides[1].src,
						width: __props.slides[1].width,
						height: __props.slides[1].height,
						alt: ""
					}, null, 8, _hoisted_16)]), _cache[1] || (_cache[1] = createElementVNode("span", { class: "dads-carousel__next-image-label" }, "次のスライド", -1))])]),
					_cache[3] || (_cache[3] = createElementVNode("div", { class: "dads-carousel__main-bg" }, [createElementVNode("div", { "data-js-main-bg": "" })], -1)),
					_cache[4] || (_cache[4] = createElementVNode("div", { class: "dads-carousel__next-bg" }, [createElementVNode("div", { "data-js-next-bg": "" })], -1))
				])]),
				createElementVNode("div", _hoisted_17, [
					createElementVNode("dads-carousel-step-nav", null, [createElementVNode("ul", _hoisted_18, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.slides, (_, i) => {
						return openBlock(), createElementBlock("li", {
							key: i,
							role: "presentation"
						}, [createElementVNode("button", _hoisted_19, [_cache[5] || (_cache[5] = createElementVNode("span", { class: "dads-u-visually-hidden" }, "スライド", -1)), createTextVNode(toDisplayString(i + 1), 1)])]);
					}), 128))])]),
					_cache[8] || (_cache[8] = createStaticVNode("<p class=\"dads-carousel__page-nav\"><button type=\"button\" data-js-prev-slide-button><svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" aria-hidden=\"true\"><path d=\"m5.27 8 5.33-5.33-.93-.94L3.4 8l6.27 6.27.93-.94L5.27 8Z\" fill=\"currentcolor\"></path></svg><span class=\"dads-u-visually-hidden\">前のスライド</span></button><span data-js-current-slide></span><button type=\"button\" data-js-next-slide-button><svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" aria-hidden=\"true\"><path d=\"m6 1.73-.93.94L10.4 8l-5.33 5.33.93.94L12.27 8 6 1.73Z\" fill=\"currentcolor\"></path></svg><span class=\"dads-u-visually-hidden\">次のスライド</span></button></p>", 1)),
					createElementVNode("details", _hoisted_20, [_cache[7] || (_cache[7] = createStaticVNode("<summary class=\"dads-disclosure__summary\"><svg class=\"dads-disclosure__icon\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"11\" fill=\"currentcolor\"></circle><circle class=\"dads-disclosure__icon-circle\" cx=\"12\" cy=\"12\" r=\"8\" fill=\"currentcolor\"></circle><path class=\"dads-disclosure__icon-triangle\" d=\"M17 10H7L12 15L17 10Z\" fill=\"Canvas\"></path></svg> すべてのスライド </summary>", 1)), createElementVNode("div", _hoisted_21, [createElementVNode("ul", _hoisted_22, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.slides, (slide, i) => {
						return openBlock(), createElementBlock("li", {
							key: i,
							class: "dads-carousel__panel-set",
							"data-js-slide": ""
						}, [
							createElementVNode("p", _hoisted_23, toDisplayString(i + 1), 1),
							createElementVNode("div", _hoisted_24, [createElementVNode("a", {
								class: "dads-carousel__main-link",
								href: slide.href
							}, [createElementVNode("span", _hoisted_26, "スライド" + toDisplayString(i + 1), 1), createElementVNode("div", _hoisted_27, [createElementVNode("img", {
								src: slide.src,
								width: slide.width,
								height: slide.height,
								alt: slide.alt
							}, null, 8, _hoisted_28)])], 8, _hoisted_25)]),
							_cache[6] || (_cache[6] = createElementVNode("div", { class: "dads-carousel__main-bg" }, [createElementVNode("div", { "data-js-bg-container": "" })], -1))
						]);
					}), 128))])])])
				])
			])], 8, _hoisted_3$29)) : createCommentVNode("", true);
		};
	}
});
// src/form-control.ts
var key = Symbol("lav-form-control");
var provideFormControl = (control) => provide(key, control);
var useFormControl = () => inject(key, void 0);
/** 空のものを除いて、idを空白でつなぐ */
var joinIds = (...ids) => ids.filter(Boolean).join(" ") || void 0;
// src/internal/attrs.ts
/** 中の要素に渡す属性から、外側の要素に付けるものや自分で組み立てるものを除く */
var omit = (attrs, ...names) => Object.fromEntries(Object.entries(attrs).filter(([name]) => !names.includes(name)));
// src/Checkbox.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$55 = ["data-size"];
var _hoisted_2$40 = { class: "dads-checkbox__checkbox" };
var _hoisted_3$28 = [
	"aria-invalid",
	"value",
	"indeterminate"
];
var _hoisted_4$22 = {
	key: 0,
	class: "dads-checkbox__label"
};
// src/Checkbox.vue
var Checkbox_default = /*@__PURE__*/ defineComponent({
	inheritAttrs: false,
	__name: "Checkbox",
	props: /*@__PURE__*/ mergeModels({
		size: { default: "md" },
		value: {}
	}, {
		"modelValue": { type: [Boolean, Array] },
		"modelModifiers": {},
		"indeterminate": {
			type: Boolean,
			default: false
		},
		"indeterminateModifiers": {}
	}),
	emits: ["update:modelValue", "update:indeterminate"],
	setup(__props, { expose: __expose }) {
		/** 選んだかどうか。配列を渡すと、選んだ項目のvalueが入る */
		const checked = useModel(__props, "modelValue");
		const indeterminate = useModel(__props, "indeterminate");
		const control = useFormControl();
		const element = useTemplateRef("element");
		__expose({ 
		/** 中のinput */
element });
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("label", {
				class: normalizeClass(["dads-checkbox", _ctx.$attrs.class]),
				"data-size": __props.size
			}, [createElementVNode("span", _hoisted_2$40, [withDirectives(createElementVNode("input", mergeProps({ "aria-invalid": unref(control)?.invalid || void 0 }, unref(omit)(_ctx.$attrs, "class"), {
				ref_key: "element",
				ref: element,
				"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => checked.value = $event),
				class: "dads-checkbox__input",
				type: "checkbox",
				value: __props.value,
				indeterminate: indeterminate.value,
				onChange: _cache[1] || (_cache[1] = ($event) => indeterminate.value = false)
			}), null, 16, _hoisted_3$28), [[vModelCheckbox, checked.value]])]), _ctx.$slots.default ? (openBlock(), createElementBlock("span", _hoisted_4$22, [renderSlot(_ctx.$slots, "default")])) : createCommentVNode("", true)], 10, _hoisted_1$55);
		};
	}
});
// src/ChipLabel.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$54 = ["data-style", "data-color"];
// src/ChipLabel.vue
var ChipLabel_default = /*@__PURE__*/ defineComponent({
	__name: "ChipLabel",
	props: {
		appearance: { default: "filled-1" },
		color: { default: "purple" }
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("span", {
				class: "dads-chip-label",
				"data-style": __props.appearance,
				"data-color": __props.color
			}, [renderSlot(_ctx.$slots, "default")], 8, _hoisted_1$54);
		};
	}
});
// src/ComboboxSelect.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$53 = [
	"^name",
	"^required",
	"^disabled",
	"data-label-placeholder"
];
var _hoisted_2$39 = {
	class: "dads-select",
	"data-js-select": ""
};
var _hoisted_3$27 = { class: "dads-select__control" };
var _hoisted_4$21 = [
	"id",
	"name",
	"multiple",
	"required",
	"disabled",
	"data-size"
];
var _hoisted_5$16 = {
	key: 0,
	value: ""
};
var _hoisted_6$14 = ["label", "disabled"];
var _hoisted_7$10 = [
	"value",
	"disabled",
	"selected"
];
var _hoisted_8$6 = [
	"value",
	"disabled",
	"selected"
];
var _hoisted_9$5 = ["data-size"];
var _hoisted_10$3 = ["data-size"];
var _hoisted_11$3 = { class: "dads-combobox-select__search" };
var _hoisted_12$2 = { class: "dads-input-text" };
var _hoisted_13$2 = ["data-size"];
var _hoisted_14$1 = {
	key: 0,
	class: "dads-combobox-select__controls"
};
var templates = `
<template data-js-option-template>
  <div class="dads-combobox-select__option" role="option" aria-selected="false" tabindex="-1">
    <span class="dads-combobox-select__option-text">
      <span class="dads-combobox-select__option-label" data-slot="label"></span>
      <span class="dads-combobox-select__option-sub-label" data-slot="subLabel"></span>
    </span>
    <span class="dads-combobox-select__check-state" data-slot="checkState"></span>
  </div>
</template>
<template data-js-option-check-template>
  <span class="dads-combobox-select__option-check">
    <svg width="20" height="20" viewBox="0 0 14 14" fill="currentcolor" aria-hidden="true">
      <path d="M5.6 11.2L12.65 4.15L11.25 2.75L5.6 8.4L2.75 5.55L1.35 6.95L5.6 11.2Z" />
    </svg>
  </span>
</template>
<template data-js-group-child-icon-template>
  <svg class="dads-combobox-select__group-child-icon" width="12" height="26" viewBox="0 0 12 26" fill="none" stroke="currentcolor" stroke-width="1" aria-hidden="true">
    <path d="M1.5 0.5v14h10" />
  </svg>
</template>`;
// src/ComboboxSelect.vue
var ComboboxSelect_default = /*@__PURE__*/ defineComponent({
	inheritAttrs: false,
	__name: "ComboboxSelect",
	props: /*@__PURE__*/ mergeModels({
		options: {},
		multiple: { type: Boolean },
		size: { default: "md" },
		placeholder: { default: "選択してください" },
		controls: {
			type: Boolean,
			default: false
		},
		name: {},
		required: { type: Boolean },
		disabled: { type: Boolean }
	}, {
		"modelValue": {},
		"modelModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["change"], ["update:modelValue"]),
	setup(__props, { emit: __emit }) {
		/** 選んだ項目のvalue。選んでいなければ空文字。multipleを付けると、valueの配列になる */
		const value = useModel(__props, "modelValue");
		const emit = __emit;
		prepareCustomElements();
		const attrs = useAttrs();
		const control = useFormControl();
		const aria = () => ({
			"aria-label": attrs["aria-label"],
			"aria-labelledby": attrs["aria-labelledby"],
			"aria-describedby": joinIds(control?.describedby, attrs["aria-describedby"]),
			"aria-invalid": attrs["aria-invalid"] ?? (control?.invalid || void 0)
		});
		const element = useTemplateRef("element");
		const ready = ref(false);
		onMounted(async () => {
			await import("lav-css/components/combobox-select.js");
			ready.value = true;
		});
		const selected = computed(() => {
			const current = value.value;
			if (Array.isArray(current)) return new Set(current);
			return new Set(current ? [current] : []);
		});
		const withSelection = (option) => ({
			...option,
			selected: selected.value.has(option.value)
		});
		watch([
			ready,
			() => element.value,
			() => JSON.stringify(__props.options)
		], () => {
			if (!ready.value || !element.value) return;
			element.value.setOptions(__props.options.map((entry) => "group" in entry ? {
				...entry,
				items: entry.items.map(withSelection)
			} : withSelection(entry)));
		}, { flush: "post" });
		const readSelected = (combobox) => [...combobox.querySelectorAll("[data-js-listbox] > [aria-selected=\"true\"]")].map((option) => option.dataset.value ?? "");
		watch([
			ready,
			() => element.value,
			selected
		], () => {
			if (!ready.value || !element.value) return;
			const current = readSelected(element.value);
			const next = [...selected.value];
			if (current.length === next.length && current.every((item) => next.includes(item))) return;
			if (__props.multiple) {
				const state = new FormData();
				for (const item of next) state.append(element.value.name, item);
				element.value.formStateRestoreCallback(state);
			} else element.value.formStateRestoreCallback(next[0] ?? "");
		}, { flush: "post" });
		function send(values) {
			value.value = __props.multiple ? values : values[0] ?? "";
		}
		function handleChange(event) {
			if (event.target !== event.currentTarget) return;
			send(readSelected(event.currentTarget));
			emit("change", event);
		}
		function handleFallbackChange(event) {
			send([...event.currentTarget.selectedOptions].map(({ value }) => value));
		}
		function handleReset(event) {
			if (!element.value || element.value.closest("form") !== event.target) return;
			setTimeout(() => {
				if (element.value) send(readSelected(element.value));
			});
		}
		onMounted(() => document.addEventListener("reset", handleReset));
		onBeforeUnmount(() => document.removeEventListener("reset", handleReset));
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("dads-combobox-select", mergeProps(unref(omit)(_ctx.$attrs, "id", "aria-label", "aria-labelledby", "aria-describedby", "aria-invalid"), {
				ref_key: "element",
				ref: element,
				key: `${__props.multiple}/${__props.controls}`,
				class: "dads-combobox-select",
				"^name": __props.name ?? "",
				"^required": __props.required ? "" : void 0,
				"^disabled": __props.disabled ? "" : void 0,
				"data-label-placeholder": __props.placeholder,
				onChange: handleChange
			}), [
				createElementVNode("span", _hoisted_2$39, [createElementVNode("span", _hoisted_3$27, [createElementVNode("select", mergeProps(aria(), {
					id: _ctx.$attrs.id ?? unref(control)?.id,
					class: "dads-select__select",
					name: __props.name,
					multiple: __props.multiple,
					required: __props.required,
					disabled: __props.disabled,
					"data-size": __props.size,
					onChange: handleFallbackChange
				}), [!__props.multiple ? (openBlock(), createElementBlock("option", _hoisted_5$16, toDisplayString(__props.placeholder), 1)) : createCommentVNode("", true), (openBlock(true), createElementBlock(Fragment, null, renderList(__props.options, (entry, i) => {
					return openBlock(), createElementBlock(Fragment, { key: i }, ["group" in entry ? (openBlock(), createElementBlock("optgroup", {
						key: 0,
						label: entry.group,
						disabled: entry.disabled
					}, [(openBlock(true), createElementBlock(Fragment, null, renderList(entry.items, (item) => {
						return openBlock(), createElementBlock("option", {
							key: item.value,
							value: item.value,
							disabled: item.disabled,
							selected: selected.value.has(item.value)
						}, toDisplayString(item.label), 9, _hoisted_7$10);
					}), 128))], 8, _hoisted_6$14)) : (openBlock(), createElementBlock("option", {
						key: 1,
						value: entry.value,
						disabled: entry.disabled,
						selected: selected.value.has(entry.value)
					}, toDisplayString(entry.label), 9, _hoisted_8$6))], 64);
				}), 128))], 16, _hoisted_4$21), _cache[0] || (_cache[0] = createElementVNode("svg", {
					class: "dads-select__chevron",
					width: "16",
					height: "16",
					viewBox: "0 0 24 24",
					"aria-hidden": "true"
				}, [createElementVNode("path", {
					d: "M12 17L3 8L4 7L12 15L20 7L21 8L12 17Z",
					fill: "currentcolor"
				})], -1))])]),
				createElementVNode("button", mergeProps(aria(), {
					class: "dads-combobox-select__trigger",
					type: "button",
					"data-size": __props.size,
					"data-js-trigger": "",
					role: "combobox",
					"aria-haspopup": "dialog",
					"aria-expanded": "false"
				}), [..._cache[1] || (_cache[1] = [createElementVNode("span", {
					class: "dads-combobox-select__opener",
					"aria-hidden": "true"
				}, [createElementVNode("svg", {
					width: "20",
					height: "20",
					viewBox: "0 0 24 24",
					fill: "currentcolor",
					"aria-hidden": "true"
				}, [createElementVNode("path", { d: "M12 17L3 8L4 7L12 15L20 7L21 8L12 17Z" })])], -1)])], 16, _hoisted_9$5),
				createElementVNode("div", {
					class: "dads-combobox-select__picker",
					"data-size": __props.size,
					"data-js-picker": "",
					role: "dialog",
					"aria-label": "選択",
					popover: "auto"
				}, [
					_cache[7] || (_cache[7] = createElementVNode("span", {
						class: "dads-u-visually-hidden",
						"aria-live": "polite",
						"data-js-search-results-announcer": ""
					}, null, -1)),
					createElementVNode("div", _hoisted_11$3, [createElementVNode("div", _hoisted_12$2, [
						_cache[2] || (_cache[2] = createElementVNode("span", {
							hidden: "",
							"data-js-search-label": ""
						}, "検索", -1)),
						_cache[3] || (_cache[3] = createElementVNode("svg", {
							width: "24",
							height: "24",
							viewBox: "0 0 24 24",
							fill: "currentcolor",
							"aria-hidden": "true"
						}, [createElementVNode("path", { d: "m21 20.5-6-6a7.4 7.4 0 0 0 1.9-5A7.4 7.4 0 0 0 9.5 2 7.5 7.5 0 1 0 14 15.5l6 6 1-1ZM3.5 9.5a6 6 0 0 1 6-6 6 6 0 0 1 6 6 6 6 0 0 1-6 6 6 6 0 0 1-6-6Z" })], -1)),
						createElementVNode("input", {
							class: "dads-input-text__input",
							type: "text",
							"data-size": __props.size,
							"data-js-search-input": "",
							role: "combobox",
							"aria-expanded": "true",
							"aria-autocomplete": "list",
							autocomplete: "off"
						}, null, 8, _hoisted_13$2)
					])]),
					__props.controls ? (openBlock(), createElementBlock("div", _hoisted_14$1, [
						createVNode(Button_default, {
							variant: "text",
							"data-js-clear-button": ""
						}, {
							default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode("選択解除", -1)])]),
							_: 1
						}),
						createVNode(Button_default, {
							class: "dads-combobox-select__sort-button",
							variant: "text",
							"data-js-sort-button": "",
							"data-sort": "none"
						}, {
							default: withCtx(() => [..._cache[5] || (_cache[5] = [createElementVNode("svg", {
								class: "dads-button__icon",
								width: "24",
								height: "24",
								viewBox: "0 0 24 24",
								fill: "none",
								role: "img",
								"aria-label": "現在：なし"
							}, [
								createElementVNode("path", {
									class: "dads-combobox-select__sort-icon-none",
									d: "M17 18.11L21.27 14L22 14.7L16.5 20L11 14.7L11.73 14L16 18.12V4H17V18.12ZM8 5.88L12.27 10L13 9.3L7.5 4L2 9.3L2.73 10L7 5.88V20H8V5.88Z"
								}),
								createElementVNode("path", {
									class: "dads-combobox-select__sort-icon-asc",
									d: "M17 18.12L21.27 14L22 14.7L16.5 20L11 14.7L11.73 14L16 18.12V4H17V18.12ZM14 8.92L11.73 11L9 8.52V20H6V8.52L3.27 11L1 8.93L7.5 3L14 8.93Z"
								}),
								createElementVNode("path", {
									class: "dads-combobox-select__sort-icon-desc",
									d: "M7 5.88L2.73 10L2 9.3L7.5 4L13 9.3L12.27 10L8 5.88V20H7V5.88ZM10 15.08L12.27 13L15 15.48V4H18V15.48L20.73 13L23 15.07L16.5 21L10 15.07Z"
								})
							], -1), createTextVNode(" 並び替え ", -1)])]),
							_: 1
						}),
						_cache[6] || (_cache[6] = createElementVNode("label", {
							class: "dads-checkbox dads-combobox-select__selection-filter",
							"data-size": "sm"
						}, [createElementVNode("span", { class: "dads-checkbox__checkbox" }, [createElementVNode("input", {
							class: "dads-checkbox__input",
							type: "checkbox",
							"data-js-selection-filter": ""
						})]), createElementVNode("span", { class: "dads-checkbox__label" }, "選択済みのみ表示")], -1))
					])) : createCommentVNode("", true),
					_cache[8] || (_cache[8] = createElementVNode("div", {
						class: "dads-combobox-select__listbox",
						role: "listbox",
						"aria-label": "候補",
						tabindex: "0",
						"data-js-listbox": ""
					}, null, -1))
				], 8, _hoisted_10$3),
				createElementVNode("div", {
					hidden: "",
					innerHTML: templates
				})
			], 16, _hoisted_1$53);
		};
	}
});
// src/DatePicker.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$52 = ["data-type"];
var _hoisted_2$38 = ["data-size"];
var _hoisted_3$26 = [
	"data-error",
	"data-disabled",
	"data-readonly"
];
var _hoisted_4$20 = [
	"value",
	"disabled",
	"readonly",
	"aria-invalid",
	"aria-describedby",
	"onInput"
];
var _hoisted_5$15 = ["disabled"];
var _hoisted_6$13 = {
	class: "dads-date-picker__calendar-popover",
	role: "dialog",
	"aria-label": "カレンダー",
	"aria-modal": "true",
	"data-js-calendar-popover": "",
	style: { "display": "none" }
};
var _hoisted_7$9 = [
	"name",
	"value",
	"disabled"
];
// src/DatePicker.vue
var DatePicker_default = /*@__PURE__*/ defineComponent({
	inheritAttrs: false,
	__name: "DatePicker",
	props: /*@__PURE__*/ mergeModels({
		variant: { default: "consolidated" },
		size: { default: "md" },
		calendar: {
			type: Boolean,
			default: true
		},
		min: {},
		max: {},
		name: {},
		disabled: { type: Boolean },
		readonly: { type: Boolean }
	}, {
		"modelValue": {},
		"modelModifiers": {},
		"invalid": { type: Boolean },
		"invalidModifiers": {}
	}),
	emits: ["update:modelValue", "update:invalid"],
	setup(__props) {
		/** 日付。YYYY-MM-DD。年月日がそろっていないときや、ない日付のときは空文字 */
		const value = useModel(__props, "modelValue");
		/** 何か入力されているのに、日付として正しくない。読み取り用 */
		const invalid = useModel(__props, "invalid");
		prepareCustomElements();
		const attrs = useAttrs();
		const control = useFormControl();
		const hasError = () => control?.invalid || attrs["aria-invalid"] === true || attrs["aria-invalid"] === "true";
		const part = computed(() => __props.variant === "separated" ? "separated-" : "");
		const fields = [
			{
				name: "year",
				label: "年"
			},
			{
				name: "month",
				label: "月"
			},
			{
				name: "day",
				label: "日"
			}
		];
		function split(text) {
			const [year = "", month = "", day = ""] = text && parseDate(text) ? text.split("-") : [];
			return [
				year,
				month,
				day
			];
		}
		const parts = ref(split(value.value));
		let sent = value.value;
		watch(value, (next) => {
			if (next === sent) return;
			sent = next;
			parts.value = split(next);
			invalid.value = false;
		});
		onMounted(async () => {
			await import("lav-css/components/date-picker.js");
			await import("lav-css/components/date-picker-motion.js");
		});
		function update(index, event) {
			parts.value[index] = event.target.value;
			send();
		}
		function send() {
			const date = parseDate(parts.value.map((text) => text.trim()).join("-"));
			sent = formatDate(date);
			value.value = sent;
			invalid.value = !date && parts.value.some((text) => text.trim() !== "");
		}
		function handleSelect({ detail }) {
			parts.value = split(formatDate(detail.date));
			send();
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("dads-date-picker", mergeProps(unref(omit)(_ctx.$attrs, "aria-describedby", "aria-invalid"), {
				key: `${__props.variant}/${__props.calendar}`,
				class: "dads-date-picker",
				"data-type": __props.variant,
				onDateSelected: handleSelect
			}), [createElementVNode("div", {
				class: "dads-date-picker__controls",
				"data-size": __props.size
			}, [createElementVNode("div", {
				class: normalizeClass(`dads-date-picker__${part.value}inputs`),
				"data-error": hasError() ? "" : void 0,
				"data-disabled": __props.disabled ? "" : void 0,
				"data-readonly": __props.readonly ? "" : void 0
			}, [(openBlock(), createElementBlock(Fragment, null, renderList(fields, (field, i) => {
				return createElementVNode("label", {
					key: field.name,
					class: normalizeClass(`dads-date-picker__${part.value}${field.name}`)
				}, [createElementVNode("span", { class: normalizeClass(`dads-date-picker__${part.value}label`) }, toDisplayString(field.label), 3), createElementVNode("input", mergeProps({ ref_for: true }, { [`data-js-${field.name}-input`]: "" }, {
					class: `dads-date-picker__${part.value}input`,
					type: "text",
					inputmode: "numeric",
					pattern: "[0-9]+",
					autocomplete: "off",
					value: parts.value[i],
					disabled: __props.disabled,
					readonly: __props.readonly,
					"aria-invalid": hasError() || void 0,
					"aria-describedby": unref(joinIds)(unref(control)?.describedby, _ctx.$attrs["aria-describedby"]),
					onInput: ($event) => update(i, $event)
				}), null, 16, _hoisted_4$20)], 2);
			}), 64))], 10, _hoisted_3$26), __props.calendar ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createElementVNode("button", {
				class: "dads-date-picker__calendar-button",
				type: "button",
				"aria-haspopup": "dialog",
				"aria-expanded": "false",
				disabled: __props.disabled || __props.readonly,
				"data-js-calendar-button": ""
			}, [..._cache[0] || (_cache[0] = [createElementVNode("svg", {
				class: "dads-date-picker__calendar-icon",
				width: "24",
				height: "24",
				viewBox: "0 0 24 24",
				role: "img",
				"aria-label": "カレンダー"
			}, [createElementVNode("rect", {
				x: "5",
				y: "10",
				width: "14",
				height: "10",
				fill: "Canvas"
			}), createElementVNode("path", {
				d: "M9 16.5C7.62 16.5 6.5 15.38 6.5 14C6.5 12.62 7.62 11.5 9 11.5C10.38 11.5 11.5 12.62 11.5 14C11.5 15.38 10.38 16.5 9 16.5ZM5 22C3.9 22 3 21.09 3 20V6C3 4.91 3.91 4 5 4H6V2H8V4H16V2H18V4H19C20.09 4 21 4.91 21 6V20C21 21.09 20.09 22 19 22H5ZM5 20H19V10H5V20Z",
				fill: "currentcolor"
			})], -1), createElementVNode("svg", {
				class: "dads-date-picker__calendar-chevron",
				viewBox: "0 0 24 24",
				"aria-hidden": "true"
			}, [createElementVNode("path", {
				d: "M12 17.1L3 8L4 7L12 15L20 7L21 8L12 17.1Z",
				fill: "currentcolor"
			})], -1)])], 8, _hoisted_5$15), createElementVNode("div", _hoisted_6$13, [_cache[1] || (_cache[1] = createElementVNode("div", {
				class: "dads-date-picker__backdrop",
				"data-js-backdrop": ""
			}, null, -1)), createVNode(Calendar_default, {
				min: __props.min,
				max: __props.max,
				"data-js-calendar": ""
			}, null, 8, ["min", "max"])])], 64)) : createCommentVNode("", true)], 8, _hoisted_2$38), __props.name ? (openBlock(), createElementBlock("input", {
				key: 0,
				type: "hidden",
				name: __props.name,
				value: value.value,
				disabled: __props.disabled
			}, null, 8, _hoisted_7$9)) : createCommentVNode("", true)], 16, _hoisted_1$52);
		};
	}
});
// src/DescriptionList.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$51 = ["data-marker"];
// src/DescriptionList.vue
var DescriptionList_default = /*@__PURE__*/ defineComponent({
	__name: "DescriptionList",
	props: { marker: {} },
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("dl", {
				class: "dads-description-list",
				"data-marker": __props.marker
			}, [renderSlot(_ctx.$slots, "default")], 8, _hoisted_1$51);
		};
	}
});
// src/DescriptionListItem.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$50 = { class: "dads-description-list__item" };
var _hoisted_2$37 = { key: 0 };
// src/DescriptionListItem.vue
var DescriptionListItem_default = /*@__PURE__*/ defineComponent({
	__name: "DescriptionListItem",
	props: {
		term: {},
		marker: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$50, [createElementVNode("dt", null, [__props.marker || _ctx.$slots.marker ? (openBlock(), createElementBlock("span", _hoisted_2$37, [renderSlot(_ctx.$slots, "marker", {}, () => [createTextVNode(toDisplayString(__props.marker), 1)])])) : createCommentVNode("", true), createTextVNode(toDisplayString(__props.term), 1)]), createElementVNode("dd", null, [renderSlot(_ctx.$slots, "default")])]);
		};
	}
});
// src/Disclosure.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$49 = ["open"];
var _hoisted_2$36 = ["id"];
var _hoisted_3$25 = { class: "dads-disclosure__content" };
var _hoisted_4$19 = { style: { "margin-bottom": "1lh" } };
var _hoisted_5$14 = ["href"];
// src/Disclosure.vue
var Disclosure_default = /*@__PURE__*/ defineComponent({
	__name: "Disclosure",
	props: /*@__PURE__*/ mergeModels({
		summary: {},
		backLink: {
			type: Boolean,
			default: false
		}
	}, {
		"open": {
			type: Boolean,
			default: false
		},
		"openModifiers": {}
	}),
	emits: ["update:open"],
	setup(__props) {
		const open = useModel(__props, "open");
		const id = useId();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("details", {
				class: "dads-disclosure",
				open: open.value,
				onToggle: _cache[0] || (_cache[0] = ($event) => open.value = $event.currentTarget.open)
			}, [createElementVNode("summary", {
				id: `${unref(id)}-summary`,
				class: "dads-disclosure__summary"
			}, [_cache[1] || (_cache[1] = createElementVNode("svg", {
				class: "dads-disclosure__icon",
				width: "24",
				height: "24",
				viewBox: "0 0 24 24",
				"aria-hidden": "true"
			}, [
				createElementVNode("circle", {
					cx: "12",
					cy: "12",
					r: "11",
					fill: "currentcolor"
				}),
				createElementVNode("circle", {
					class: "dads-disclosure__icon-circle",
					cx: "12",
					cy: "12",
					r: "8",
					fill: "currentcolor"
				}),
				createElementVNode("path", {
					class: "dads-disclosure__icon-triangle",
					d: "M17 10H7L12 15L17 10Z",
					fill: "Canvas"
				})
			], -1)), createTextVNode(" " + toDisplayString(__props.summary), 1)], 8, _hoisted_2$36), createElementVNode("div", _hoisted_3$25, [__props.backLink ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createElementVNode("div", _hoisted_4$19, [renderSlot(_ctx.$slots, "default")]), createElementVNode("a", {
				class: "dads-disclosure__back-link",
				href: `#${unref(id)}-summary`
			}, [createVNode(BackLinkIcon_default, { class: "dads-disclosure__back-link-icon" }), createTextVNode(" 「" + toDisplayString(__props.summary) + "」の先頭に戻る ", 1)], 8, _hoisted_5$14)], 64)) : renderSlot(_ctx.$slots, "default", {}, void 0, void 0, 1)])], 40, _hoisted_1$49);
		};
	}
});
// src/Divider.vue
var Divider_default = /*@__PURE__*/ defineComponent({
	__name: "Divider",
	props: {
		color: { default: "solid-gray-420" },
		appearance: { default: "solid" },
		width: { default: 1 },
		decorative: {
			type: Boolean,
			default: false
		}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createBlock(resolveDynamicComponent(__props.decorative ? "div" : "hr"), {
				class: "dads-divider",
				"data-color": __props.color,
				"data-style": __props.appearance,
				"data-width": __props.width
			}, null, 8, [
				"data-color",
				"data-style",
				"data-width"
			]);
		};
	}
});
// src/internal/CloseIcon.vue
var _sfc_main$1 = {};
var _hoisted_1$48 = {
	width: "24",
	height: "24",
	viewBox: "0 0 120 120",
	"aria-hidden": "true"
};
function _sfc_render$1(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$48, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		d: "M32 95L25 88L53 60L25 32L32 25L60 53L88 25L95 32L67 60L95 88L88 95L60 67L32 95Z",
		fill: "currentcolor"
	}, null, -1)])]);
}
var CloseIcon_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["render", _sfc_render$1]]);
// src/HamburgerMenuButton.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$47 = ["command"];
var _hoisted_2$35 = {
	key: 1,
	class: "dads-hamburger-menu-button__icon",
	width: "24",
	height: "24",
	viewBox: "0 0 24 24",
	"aria-hidden": "true"
};
// src/HamburgerMenuButton.vue
var HamburgerMenuButton_default = /*@__PURE__*/ defineComponent({
	__name: "HamburgerMenuButton",
	props: {
		action: { default: "open" },
		label: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("button", {
				type: "button",
				class: "dads-hamburger-menu-button",
				command: __props.action === "close" ? "close" : void 0
			}, [__props.action === "close" ? (openBlock(), createBlock(CloseIcon_default, {
				key: 0,
				class: "dads-hamburger-menu-button__icon"
			})) : (openBlock(), createElementBlock("svg", _hoisted_2$35, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
				d: "M3 18V16H21V18H3ZM3 13V11H21V13H3ZM3 8V6H21V8H3Z",
				fill: "currentcolor"
			}, null, -1)])])), createTextVNode(" " + toDisplayString(__props.label ?? (__props.action === "open" ? "メニュー" : "閉じる")), 1)], 8, _hoisted_1$47);
		};
	}
});
// src/internal/Dialog.vue
var Dialog_default = /*@__PURE__*/ defineComponent({
	__name: "Dialog",
	props: {
		"open": {
			type: Boolean,
			default: false
		},
		"openModifiers": {}
	},
	emits: /*@__PURE__*/ mergeModels(["close"], ["update:open"]),
	setup(__props, { emit: __emit }) {
		const open = useModel(__props, "open");
		const emit = __emit;
		const element = useTemplateRef("element");
		const load = () => import("lav-css/components/dialog-motion.js");
		function sync() {
			const dialog = element.value;
			if (open.value && !dialog.open) dialog.showModal();
			else if (!open.value && dialog.open) load().then(({ closeDialog }) => closeDialog(dialog));
		}
		onMounted(() => {
			load();
			sync();
		});
		watch(open, sync, { flush: "post" });
		function handleCancel(event) {
			if (event.target !== element.value) return;
			event.preventDefault();
			open.value = false;
		}
		function handleClose() {
			const dialog = element.value;
			if (open.value && dialog.hasAttribute("data-closing")) {
				dialog.showModal();
				return;
			}
			open.value = false;
			emit("close");
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("dialog", {
				ref_key: "element",
				ref: element,
				onCancel: handleCancel,
				onClose: handleClose
			}, [renderSlot(_ctx.$slots, "default")], 544);
		};
	}
});
// src/internal/links.ts
/**
* 同じタブで移動するクリックなら、そのリンクを返す。
* RouterLinkは移動するときに preventDefault を呼ぶので、defaultPrevented は見ない
*/
function findLeavingLink(event) {
	if (event.button !== 0) return null;
	if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return null;
	const link = event.target.closest("a[href]");
	if (!(link instanceof HTMLAnchorElement) || link.hasAttribute("download")) return null;
	return link.target === "" || link.target === "_self" ? link : null;
}
// src/Drawer.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$46 = ["id"];
var _hoisted_2$34 = { class: "dads-drawer__header" };
// src/Drawer.vue
var Drawer_default = /*@__PURE__*/ defineComponent({
	__name: "Drawer",
	props: /*@__PURE__*/ mergeModels({
		heading: { default: "メニュー" },
		placement: { default: "left" }
	}, {
		"open": {
			type: Boolean,
			default: false
		},
		"openModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["close"], ["update:open"]),
	setup(__props) {
		const open = useModel(__props, "open");
		const id = useId();
		function closeOnLeave(event) {
			if (findLeavingLink(event)) open.value = false;
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(Dialog_default, {
				open: open.value,
				"onUpdate:open": _cache[1] || (_cache[1] = ($event) => open.value = $event),
				class: "dads-drawer",
				"data-placement": __props.placement,
				"aria-labelledby": `${unref(id)}-heading`,
				onClose: _cache[2] || (_cache[2] = ($event) => _ctx.$emit("close"))
			}, {
				default: withCtx(() => [
					createElementVNode("h2", {
						id: `${unref(id)}-heading`,
						class: "dads-u-visually-hidden"
					}, toDisplayString(__props.heading), 9, _hoisted_1$46),
					createElementVNode("div", _hoisted_2$34, [createVNode(HamburgerMenuButton_default, {
						action: "close",
						onClick: _cache[0] || (_cache[0] = ($event) => open.value = false)
					})]),
					createElementVNode("div", {
						class: "dads-drawer__body",
						onClick: closeOnLeave
					}, [renderSlot(_ctx.$slots, "default")])
				]),
				_: 3
			}, 8, [
				"open",
				"data-placement",
				"aria-labelledby"
			]);
		};
	}
});
// src/internal/NewTabIcon.vue
var _sfc_main = {};
var _hoisted_1$45 = {
	width: "16",
	height: "16",
	viewBox: "0 0 48 48",
	role: "img",
	"aria-label": "新規タブで開きます"
};
function _sfc_render(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$45, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		d: "M22 6V9H9V39H39V26H42V42H6V6H22ZM42 6V20H39V11.2L21 29L19 27L36.8 9H28V6H42Z",
		fill: "currentcolor"
	}, null, -1)])]);
}
var NewTabIcon_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render]]);
// src/EmergencyBanner.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$44 = { class: "dads-emergency-banner" };
var _hoisted_2$33 = { class: "dads-emergency-banner__header" };
var _hoisted_3$24 = ["datetime"];
var _hoisted_4$18 = { class: "dads-emergency-banner__body" };
var _hoisted_5$13 = {
	key: 0,
	class: "dads-emergency-banner__action"
};
var _hoisted_6$12 = ["href", "target"];
var _hoisted_7$8 = {
	key: 0,
	class: "dads-emergency-banner__button-icon"
};
// src/EmergencyBanner.vue
var EmergencyBanner_default = /*@__PURE__*/ defineComponent({
	__name: "EmergencyBanner",
	props: {
		heading: {},
		headingLevel: { default: 2 },
		timestamp: {},
		datetime: {},
		link: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("article", _hoisted_1$44, [
				createElementVNode("header", _hoisted_2$33, [(openBlock(), createBlock(resolveDynamicComponent(`h${__props.headingLevel}`), { class: "dads-emergency-banner__heading" }, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.heading), 1)]),
					_: 1
				})), __props.timestamp ? (openBlock(), createElementBlock("time", {
					key: 0,
					class: "dads-emergency-banner__timestamp",
					datetime: __props.datetime
				}, toDisplayString(__props.timestamp), 9, _hoisted_3$24)) : createCommentVNode("", true)]),
				createElementVNode("div", _hoisted_4$18, [renderSlot(_ctx.$slots, "default")]),
				__props.link ? (openBlock(), createElementBlock("div", _hoisted_5$13, [createElementVNode("a", {
					class: "dads-emergency-banner__button",
					href: __props.link.href,
					target: __props.link.target
				}, [createTextVNode(toDisplayString(__props.link.label) + " ", 1), __props.link.target === "_blank" ? (openBlock(), createElementBlock("span", _hoisted_7$8, [createVNode(NewTabIcon_default, { class: "dads-emergency-banner__button-icon-glyph" })])) : createCommentVNode("", true)], 8, _hoisted_6$12)])) : createCommentVNode("", true)
			]);
		};
	}
});
// src/internal/FileUploadButton.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$43 = { class: "dads-file-upload__button-area" };
// src/internal/FileUploadButton.vue
var FileUploadButton_default = /*@__PURE__*/ defineComponent({
	inheritAttrs: false,
	__name: "FileUploadButton",
	props: { canDrop: { type: Boolean } },
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$43, [createVNode(Button_default, mergeProps(_ctx.$attrs, {
				variant: "outline",
				"data-js-select-button": ""
			}), {
				default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("ファイルを選択", -1)])]),
				_: 1
			}, 16), __props.canDrop ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [_cache[1] || (_cache[1] = createElementVNode("span", null, "または、", -1)), _cache[2] || (_cache[2] = createElementVNode("span", null, "このエリア内にドラッグ＆ドロップ", -1))], 64)) : createCommentVNode("", true)]);
		};
	}
});
// src/FileUpload.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$42 = [
	"max-files",
	"max-file-size",
	"max-total-size",
	"data-drop-area-size"
];
var _hoisted_2$32 = [
	"id",
	"name",
	"multiple",
	"accept"
];
var _hoisted_3$23 = { class: "dads-file-upload__inner" };
var _hoisted_4$17 = {
	key: 1,
	class: "dads-file-upload__drop-area",
	"data-js-drop-area": ""
};
var _hoisted_5$12 = ["id"];
var _hoisted_6$11 = ["id"];
var _hoisted_7$7 = ["hidden"];
var _hoisted_8$5 = {
	class: "dads-file-upload__file-info",
	"data-js-file-info": ""
};
var _hoisted_9$4 = {
	class: "dads-file-upload__file-name",
	"data-slot": "fileName"
};
var _hoisted_10$2 = { class: "dads-file-upload__file-meta" };
var _hoisted_11$2 = { "data-slot": "fileSize" };
var _hoisted_12$1 = { "data-slot": "fileSizeBytes" };
var _hoisted_13$1 = {
	key: 0,
	class: "dads-file-upload__viewport-overlay",
	"data-js-viewport-overlay": "",
	hidden: ""
};
var itemTemplate = `
<template data-js-template>
<li class="dads-file-upload__file-item">
  <div class="dads-file-upload__file-marker"></div>
  <div class="dads-file-upload__file-info" data-js-file-info>
    <p>
      <span class="dads-file-upload__file-name" data-slot="fileName"></span>
      <span class="dads-file-upload__file-meta">
        <span data-slot="fileSize"></span>（<span data-slot="fileSizeBytes"></span>バイト）
      </span>
    </p>
  </div>
  <button class="dads-button dads-file-upload__remove-button" type="button" data-type="text" data-size="xs" data-js-remove-button>解除</button>
</li>
</template>`;
// src/FileUpload.vue
var FileUpload_default = /*@__PURE__*/ defineComponent({
	inheritAttrs: false,
	__name: "FileUpload",
	props: /*@__PURE__*/ mergeModels({
		multiple: { type: Boolean },
		accept: {},
		maxFiles: {},
		maxFileSize: {},
		maxTotalSize: {},
		dropAreaSize: { default: "normal" },
		name: {}
	}, {
		"modelValue": {},
		"modelModifiers": {},
		"existing": {},
		"existingModifiers": {},
		"invalid": { type: Boolean },
		"invalidModifiers": {}
	}),
	emits: [
		"update:modelValue",
		"update:existing",
		"update:invalid"
	],
	setup(__props) {
		/** 選んだファイル。エラーのあるファイルも入る */
		const files = useModel(__props, "modelValue");
		/** 送信済みのファイル。最初の値を一覧に出し、「解除」を押すと配列から外れる */
		const existing = useModel(__props, "existing");
		/** 数、大きさ、種類のどれかがエラーになっている。読み取り用 */
		const invalid = useModel(__props, "invalid");
		prepareCustomElements();
		const attrs = useAttrs();
		const control = useFormControl();
		const uid = useId();
		const describedby = () => joinIds(`${uid}-selected`, `${uid}-errors`, control?.describedby, attrs["aria-describedby"]);
		const element = useTemplateRef("element");
		const ready = ref(false);
		const initial = shallowRef([...existing.value ?? []]);
		watch(() => __props.dropAreaSize, () => initial.value = [...existing.value ?? []]);
		const originals = /* @__PURE__ */ new Map();
		onMounted(async () => {
			await import("lav-css/components/file-upload.js");
			await import("lav-css/components/file-upload-motion.js");
			ready.value = true;
		});
		watch([ready, element], (_, __, onCleanup) => {
			const upload = element.value;
			if (!ready.value || !upload) return;
			originals.clear();
			upload.files.filter((file) => file.isExisting).forEach((file, i) => originals.set(file.id, initial.value[i]));
			onCleanup(mirror(upload, { attributeFilter: ["data-multiple"] }, () => receive(upload)));
			show();
		}, { flush: "post" });
		function receive(upload) {
			const rows = upload.files;
			files.value = rows.flatMap(({ file }) => file ?? []);
			if (existing.value) existing.value = rows.flatMap((row) => originals.get(row.id) ?? []);
			invalid.value = upload.errors.length > 0;
		}
		function show() {
			const upload = element.value;
			if (!ready.value || !upload) return;
			const next = files.value ?? [];
			const rows = upload.files.filter((row) => row.file);
			for (const row of rows) if (!next.includes(row.file)) upload.removeFile(row.id);
			const added = next.filter((file) => !rows.some((row) => row.file === file));
			if (added.length) upload.addFiles(added);
		}
		watch(files, show, { flush: "post" });
		function formatSize(bytes) {
			if (bytes === 0) return "0B";
			const unit = Math.min(3, Math.floor(Math.log(bytes) / Math.log(1024)));
			return `${Number((bytes / 1024 ** unit).toFixed(unit && 1))}${[
				"B",
				"KB",
				"MB",
				"GB"
			][unit]}`;
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("dads-file-upload", mergeProps(unref(omit)(_ctx.$attrs, "id", "aria-describedby"), {
				ref_key: "element",
				ref: element,
				key: __props.dropAreaSize,
				class: "dads-file-upload",
				"max-files": __props.maxFiles,
				"max-file-size": __props.maxFileSize,
				"max-total-size": __props.maxTotalSize,
				"data-drop-area-size": __props.dropAreaSize === "viewport" ? void 0 : "normal"
			}), [
				createElementVNode("input", {
					id: _ctx.$attrs.id ?? unref(control)?.id ?? `${unref(uid)}-input`,
					class: "dads-file-upload__input",
					type: "file",
					name: __props.name,
					multiple: __props.multiple,
					accept: __props.accept,
					"data-js-input": ""
				}, null, 8, _hoisted_2$32),
				_cache[6] || (_cache[6] = createElementVNode("div", {
					class: "dads-u-visually-hidden",
					"aria-live": "polite",
					"data-js-announcer": ""
				}, null, -1)),
				_cache[7] || (_cache[7] = createElementVNode("div", {
					class: "dads-u-visually-hidden",
					"aria-live": "assertive",
					"data-js-announcer-assertive": ""
				}, null, -1)),
				createElementVNode("div", _hoisted_3$23, [
					__props.dropAreaSize === "none" ? (openBlock(), createBlock(FileUploadButton_default, {
						key: 0,
						id: `${unref(uid)}-button`,
						"can-drop": false,
						"aria-labelledby": unref(joinIds)(unref(control)?.labelId, `${unref(uid)}-button`),
						"aria-describedby": describedby()
					}, null, 8, [
						"id",
						"aria-labelledby",
						"aria-describedby"
					])) : (openBlock(), createElementBlock("div", _hoisted_4$17, [createVNode(FileUploadButton_default, {
						id: `${unref(uid)}-button`,
						"can-drop": true,
						"aria-labelledby": unref(joinIds)(unref(control)?.labelId, `${unref(uid)}-button`),
						"aria-describedby": describedby()
					}, null, 8, [
						"id",
						"aria-labelledby",
						"aria-describedby"
					])])),
					createElementVNode("p", {
						id: `${unref(uid)}-selected`,
						class: "dads-file-upload__select-summary",
						"data-js-select-summary": ""
					}, null, 8, _hoisted_5$12),
					createElementVNode("ul", {
						id: `${unref(uid)}-errors`,
						class: "dads-file-upload__error-messages",
						"data-js-error-messages": ""
					}, null, 8, _hoisted_6$11),
					createElementVNode("ul", {
						class: "dads-file-upload__file-list",
						hidden: initial.value.length === 0,
						"data-js-file-list": ""
					}, [(openBlock(true), createElementBlock(Fragment, null, renderList(initial.value, (file, i) => {
						return openBlock(), createElementBlock("li", {
							key: i,
							class: "dads-file-upload__file-item"
						}, [
							_cache[4] || (_cache[4] = createElementVNode("div", { class: "dads-file-upload__file-marker" }, null, -1)),
							createElementVNode("div", _hoisted_8$5, [createElementVNode("p", null, [
								createElementVNode("span", _hoisted_9$4, toDisplayString(file.name), 1),
								_cache[2] || (_cache[2] = createTextVNode(toDisplayString(" ") + " ", -1)),
								createElementVNode("span", _hoisted_10$2, [
									createElementVNode("span", _hoisted_11$2, toDisplayString(formatSize(file.size)), 1),
									_cache[0] || (_cache[0] = createTextVNode("（", -1)),
									createElementVNode("span", _hoisted_12$1, toDisplayString(file.size.toLocaleString("ja-JP")), 1),
									_cache[1] || (_cache[1] = createTextVNode("バイト） ", -1))
								])
							])]),
							createVNode(Button_default, {
								class: "dads-file-upload__remove-button",
								variant: "text",
								size: "xs",
								"data-js-remove-button": ""
							}, {
								default: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode("解除", -1)])]),
								_: 1
							})
						]);
					}), 128))], 8, _hoisted_7$7)
				]),
				__props.dropAreaSize === "viewport" ? (openBlock(), createElementBlock("div", _hoisted_13$1, [..._cache[5] || (_cache[5] = [createElementVNode("div", { class: "dads-file-upload__viewport-overlay-message" }, [
					createElementVNode("span", {
						class: "dads-file-upload__viewport-overlay-label",
						"data-js-viewport-overlay-label": "",
						hidden: ""
					}),
					createElementVNode("span", null, "このエリア内にファイルを"),
					createElementVNode("span", null, "ドラッグ＆ドロップ")
				], -1)])])) : createCommentVNode("", true),
				createElementVNode("div", {
					hidden: "",
					innerHTML: itemTemplate
				})
			], 16, _hoisted_1$42);
		};
	}
});
// src/internal/FormControlLabelText.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$41 = {
	key: 0,
	class: "dads-form-control-label__requirement",
	"data-required": "true"
};
var _hoisted_2$31 = {
	key: 1,
	class: "dads-form-control-label__requirement"
};
var _hoisted_3$22 = {
	key: 2,
	class: "dads-form-control-label__status"
};
// src/internal/FormControlLabelText.vue
var FormControlLabelText_default = /*@__PURE__*/ defineComponent({
	__name: "FormControlLabelText",
	props: {
		label: {},
		requirement: {},
		status: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [
				createTextVNode(toDisplayString(__props.label) + " ", 1),
				__props.requirement === "required" ? (openBlock(), createElementBlock("span", _hoisted_1$41, "※必須")) : __props.requirement === "optional" ? (openBlock(), createElementBlock("span", _hoisted_2$31, "任意")) : createCommentVNode("", true),
				_cache[0] || (_cache[0] = createTextVNode(" " + toDisplayString(" ") + " ", -1)),
				__props.status ? (openBlock(), createElementBlock("span", _hoisted_3$22, toDisplayString(__props.status), 1)) : createCommentVNode("", true)
			], 64);
		};
	}
});
// src/FormControlLabel.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$40 = {
	key: 0,
	class: "dads-form-control-label__legend"
};
var _hoisted_2$30 = ["id"];
var _hoisted_3$21 = ["id", "for"];
var _hoisted_4$16 = ["id"];
var _hoisted_5$11 = { class: "dads-form-control-label__field" };
var _hoisted_6$10 = ["id"];
// src/FormControlLabel.vue
var FormControlLabel_default = /*@__PURE__*/ defineComponent({
	inheritAttrs: false,
	__name: "FormControlLabel",
	props: {
		label: {},
		size: { default: "md" },
		group: {
			type: Boolean,
			default: false
		},
		for: {},
		requirement: {},
		status: {},
		support: {},
		error: {},
		direction: { default: "vertical" }
	},
	setup(__props) {
		const uid = useId();
		const inputId = computed(() => __props.for ?? `${uid}-control`);
		const messageIds = computed(() => joinIds(__props.error && `${uid}-error`, __props.support && `${uid}-support`));
		provideFormControl({
			get id() {
				return __props.group ? void 0 : inputId.value;
			},
			get describedby() {
				return __props.group ? void 0 : messageIds.value;
			},
			get invalid() {
				return Boolean(__props.error);
			},
			labelId: `${uid}-label`,
			name: `${uid}-name`
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(resolveDynamicComponent(__props.group ? "fieldset" : "div"), mergeProps(_ctx.$attrs, {
				class: "dads-form-control-label",
				"data-size": __props.size,
				"data-direction": __props.direction === "horizontal" ? "horizontal" : void 0,
				"aria-describedby": unref(joinIds)(__props.group && messageIds.value, _ctx.$attrs["aria-describedby"])
			}), {
				default: withCtx(() => [
					__props.group ? (openBlock(), createElementBlock("legend", _hoisted_1$40, [createElementVNode("span", {
						id: `${unref(uid)}-label`,
						class: "dads-form-control-label__label"
					}, [createVNode(FormControlLabelText_default, {
						label: __props.label,
						requirement: __props.requirement,
						status: __props.status
					}, null, 8, [
						"label",
						"requirement",
						"status"
					])], 8, _hoisted_2$30)])) : (openBlock(), createElementBlock("label", {
						key: 1,
						id: `${unref(uid)}-label`,
						class: "dads-form-control-label__label",
						for: inputId.value
					}, [createVNode(FormControlLabelText_default, {
						label: __props.label,
						requirement: __props.requirement,
						status: __props.status
					}, null, 8, [
						"label",
						"requirement",
						"status"
					])], 8, _hoisted_3$21)),
					__props.support ? (openBlock(), createElementBlock("p", {
						key: 2,
						id: `${unref(uid)}-support`,
						class: "dads-form-control-label__support-text"
					}, toDisplayString(__props.support), 9, _hoisted_4$16)) : createCommentVNode("", true),
					createElementVNode("div", _hoisted_5$11, [renderSlot(_ctx.$slots, "default"), __props.error ? (openBlock(), createElementBlock("p", {
						key: 0,
						id: `${unref(uid)}-error`,
						class: "dads-form-control-label__error-text"
					}, toDisplayString(__props.error), 9, _hoisted_6$10)) : createCommentVNode("", true)])
				]),
				_: 3
			}, 16, [
				"data-size",
				"data-direction",
				"aria-describedby"
			]);
		};
	}
});
// src/internal/CompactCloseIcon.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$39 = ["aria-label"];
// src/internal/CompactCloseIcon.vue
var CompactCloseIcon_default = /*@__PURE__*/ defineComponent({
	__name: "CompactCloseIcon",
	props: { label: { default: "閉じる" } },
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("svg", {
				width: "44",
				height: "44",
				viewBox: "0 0 44 44",
				role: "img",
				"aria-label": __props.label
			}, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
				d: "m13 26-2-2 9-9-9-9 2-2 9 9 9-9 2 2-9 9 9 9-2 2-9-9-9 9ZM11.8 30v3.6H9v5.3H8V30h3.8ZM9 32.1v.7h1.7V32H9Zm0-.7h1.7v-.6H9v.6ZM16.4 30v7.6c0 .5 0 1-.5 1.1-.4.2-1 .2-2 .2 0-.3-.1-.7-.3-1h1.5c.2 0 .2-.1.2-.3v-4h-2.8V30h4Zm-2.8 2.1v.7h1.7v-.7h-1.7Zm0-1.3v.6h1.7v-.6h-1.7ZM13.3 34.6h1.4v.9h-1.4v2.2c0 .5 0 .7-.4.8-.3.2-.7.2-1.3.2l-.3-.9h.9l.1-.1v-1.5a8 8 0 0 1-2.3 1.9l-.6-.8c1-.4 1.8-1 2.5-1.8H9.7v-1h2.6v-.7h1v.8ZM23 31l1 1.6-.9.4c-.2-.6-.5-1.1-.9-1.6l.8-.3Zm1.3-.5 1 1.6-.8.4-1-1.6.8-.4Zm-4-.3c-.2 2-.1 4-.2 6 0 .3 0 .6.2.8.3.4.7.5 1.3.5 1.7 0 2.7-1 3.4-2l.9 1a5.3 5.3 0 0 1-4.3 2.2c-1 0-2-.3-2.3-1-.3-.3-.3-.6-.3-1.2v-6.3h1.4ZM28.8 30.5H31a60.3 60.3 0 0 0 2.8-.1l.6.8c-1.1.6-2 1.5-3 2.3l1-.1c1.5 0 3 .9 3 2.4 0 1.1-.6 2-1.6 2.4-.5.3-1.2.4-2 .4-1 0-2.3-.4-2.3-1.6 0-.9.8-1.5 1.7-1.5a2 2 0 0 1 2.1 2l-1 .2c0-.7-.4-1.3-1.1-1.3-.3 0-.7.2-.7.5 0 .6.7.7 1.1.7 1.7 0 2.6-.7 2.6-1.8 0-1-1.2-1.6-2-1.6-.9 0-1.5.2-2 .6-.7.3-1.2.8-1.8 1.5l-.8-.9 2.6-2.1 2.1-1.8c-1.1 0-2.2 0-3.3.2v-1.2Z",
				fill: "currentcolor"
			}, null, -1)])], 8, _hoisted_1$39);
		};
	}
});
// src/HamburgerMenuIconButton.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$38 = {
	type: "button",
	class: "dads-hamburger-menu-icon-button"
};
var _hoisted_2$29 = ["aria-label"];
// src/HamburgerMenuIconButton.vue
var HamburgerMenuIconButton_default = /*@__PURE__*/ defineComponent({
	__name: "HamburgerMenuIconButton",
	props: {
		action: { default: "open" },
		label: {}
	},
	setup(__props) {
		const name = computed(() => __props.label ?? (__props.action === "open" ? "メニュー" : "閉じる"));
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("button", _hoisted_1$38, [__props.action === "close" ? (openBlock(), createBlock(CompactCloseIcon_default, {
				key: 0,
				class: "dads-hamburger-menu-icon-button__icon",
				label: name.value
			}, null, 8, ["label"])) : (openBlock(), createElementBlock("svg", {
				key: 1,
				class: "dads-hamburger-menu-icon-button__icon",
				width: "44",
				height: "44",
				viewBox: "0 0 44 44",
				role: "img",
				"aria-label": name.value
			}, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
				d: "M39 23v2H5v-2h34Zm0-6H5v-2h34v2Zm0-8H5V7h34v2ZM31 33.2h8v1.5h-8v-1.5ZM29 33c-.4 1.2-.3 2.5-.5 3.7H30v1.2H23v-1.3H27l.4-2.7H24v-1.3c1.2 0 2.9.3 4.2 0l1 .5ZM14.5 31c2 .2 4.2.2 6.3 0v1.5h-6.3V31Zm-.8 4.9c2.5 0 5.3.2 8 0v1.5a85 85 0 0 0-8 0v-1.5ZM12.3 30.5c-.6 1.2-1 2.5-1.7 3.6.9.7 1.7 1.4 2.4 2.2l-1 1-2.2-2c-.9 1-2 2-3.7 3l-1.1-1c1.6-.8 2.8-1.8 3.7-3a27 27 0 0 0-2.6-1.8l.8-1a40 40 0 0 1 2.6 1.8c.7-1 1.2-2.2 1.4-3.3l1.4.5Z",
				fill: "currentcolor"
			}, null, -1)])], 8, _hoisted_2$29))]);
		};
	}
});
// src/Heading.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$37 = {
	key: 0,
	class: "dads-heading__shoulder"
};
// src/Heading.vue
var Heading_default = /*@__PURE__*/ defineComponent({
	__name: "Heading",
	props: {
		headingLevel: { default: 2 },
		size: { default: 36 },
		chip: {
			type: Boolean,
			default: false
		},
		rule: {},
		shoulder: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createBlock(resolveDynamicComponent(__props.shoulder ? "hgroup" : "div"), {
				class: "dads-heading",
				"data-size": __props.size,
				"data-chip": __props.chip ? "" : void 0,
				"data-rule": __props.rule
			}, {
				default: withCtx(() => [__props.shoulder ? (openBlock(), createElementBlock("p", _hoisted_1$37, toDisplayString(__props.shoulder), 1)) : createCommentVNode("", true), (openBlock(), createBlock(resolveDynamicComponent(`h${__props.headingLevel}`), { class: "dads-heading__heading" }, {
					default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
					_: 3
				}))]),
				_: 3
			}, 8, [
				"data-size",
				"data-chip",
				"data-rule"
			]);
		};
	}
});
// src/HorizontalMenu.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$36 = ["aria-label"];
// src/HorizontalMenu.vue
var HorizontalMenu_default = /*@__PURE__*/ defineComponent({
	inheritAttrs: false,
	__name: "HorizontalMenu",
	props: { label: {} },
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("nav", mergeProps(unref(omit)(_ctx.$attrs, "class"), { "aria-label": __props.label }), [createElementVNode("ul", {
				class: normalizeClass(["dads-horizontal-menu", _ctx.$attrs.class]),
				"data-js-mega-menu-navigation": ""
			}, [renderSlot(_ctx.$slots, "default")], 2)], 16, _hoisted_1$36);
		};
	}
});
// src/HorizontalMenuItem.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$35 = { class: "dads-horizontal-menu__item" };
var _hoisted_2$28 = ["popovertarget"];
var _hoisted_3$20 = { class: "dads-horizontal-menu__label" };
var _hoisted_4$15 = ["id"];
var _hoisted_5$10 = ["href", "aria-current"];
var _hoisted_6$9 = { class: "dads-horizontal-menu__label" };
// src/HorizontalMenuItem.vue
var HorizontalMenuItem_default = /*@__PURE__*/ defineComponent({
	__name: "HorizontalMenuItem",
	props: {
		label: {},
		href: {},
		current: { type: Boolean }
	},
	setup(__props) {
		prepareCustomElements();
		const id = useId();
		const slots = useSlots();
		onMounted(() => {
			if (!slots.default) return;
			import("lav-css/components/mega-menu.js");
			import("lav-css/components/mega-menu-motion.js");
		});
		function closeOnLeave(event) {
			if (findLeavingLink(event)) event.currentTarget.hidePopover();
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("li", _hoisted_1$35, [_ctx.$slots.default ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createElementVNode("button", {
				class: "dads-horizontal-menu__item-inner",
				type: "button",
				popovertarget: `${unref(id)}-menu`
			}, [
				renderSlot(_ctx.$slots, "icon"),
				createElementVNode("span", _hoisted_3$20, toDisplayString(__props.label), 1),
				_cache[0] || (_cache[0] = createElementVNode("svg", {
					class: "dads-horizontal-menu__chevron",
					width: "16",
					height: "16",
					viewBox: "0 0 24 24",
					"aria-hidden": "true"
				}, [createElementVNode("path", {
					d: "M12 17L3 8L4 7L12 15L20 7L21 8L12 17Z",
					fill: "currentcolor"
				})], -1))
			], 8, _hoisted_2$28), createElementVNode("dads-mega-menu", {
				id: `${unref(id)}-menu`,
				class: "dads-mega-menu",
				popover: "auto",
				onClick: closeOnLeave
			}, [renderSlot(_ctx.$slots, "default")], 8, _hoisted_4$15)], 64)) : (openBlock(), createElementBlock("a", {
				key: 1,
				class: "dads-horizontal-menu__item-inner",
				href: __props.href,
				"aria-current": __props.current ? "page" : void 0
			}, [renderSlot(_ctx.$slots, "icon"), createElementVNode("span", _hoisted_6$9, toDisplayString(__props.label), 1)], 8, _hoisted_5$10))]);
		};
	}
});
// src/Image.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$34 = ["data-full-width"];
var _hoisted_2$27 = ["src", "alt"];
var _hoisted_3$19 = ["data-style"];
// src/Image.vue
var Image_default = /*@__PURE__*/ defineComponent({
	inheritAttrs: false,
	__name: "Image",
	props: {
		src: {},
		alt: {},
		href: {},
		bordered: { type: Boolean },
		fullWidth: { type: Boolean },
		caption: {},
		captionAppearance: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("figure", {
				class: normalizeClass(["dads-image", _ctx.$attrs.class]),
				"data-full-width": __props.fullWidth ? "" : void 0
			}, [(openBlock(), createBlock(resolveDynamicComponent(__props.href === void 0 ? "div" : "a"), {
				class: "dads-image__image-area",
				href: __props.href,
				"data-bordered": __props.bordered ? "" : void 0
			}, {
				default: withCtx(() => [createElementVNode("img", mergeProps(unref(omit)(_ctx.$attrs, "class"), {
					class: "dads-image__img",
					src: __props.src,
					alt: __props.alt
				}), null, 16, _hoisted_2$27)]),
				_: 1
			}, 8, ["href", "data-bordered"])), __props.caption ? (openBlock(), createElementBlock("figcaption", {
				key: 0,
				class: "dads-image__caption",
				"data-style": __props.captionAppearance
			}, toDisplayString(__props.caption), 9, _hoisted_3$19)) : createCommentVNode("", true)], 10, _hoisted_1$34);
		};
	}
});
// src/InputText.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$33 = [
	"id",
	"aria-invalid",
	"data-size",
	"aria-describedby"
];
// src/InputText.vue
var InputText_default = /*@__PURE__*/ defineComponent({
	inheritAttrs: false,
	__name: "InputText",
	props: /*@__PURE__*/ mergeModels({ size: { default: "md" } }, {
		"modelValue": {},
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props, { expose: __expose }) {
		const value = useModel(__props, "modelValue");
		const control = useFormControl();
		const element = useTemplateRef("element");
		__expose({ 
		/** 中のinput */
element });
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("span", { class: normalizeClass(["dads-input-text", _ctx.$attrs.class]) }, [withDirectives(createElementVNode("input", mergeProps({
				id: unref(control)?.id,
				"aria-invalid": unref(control)?.invalid || void 0
			}, unref(omit)(_ctx.$attrs, "class"), {
				ref_key: "element",
				ref: element,
				"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => value.value = $event),
				class: "dads-input-text__input",
				"data-size": __props.size,
				"aria-describedby": unref(joinIds)(unref(control)?.describedby, _ctx.$attrs["aria-describedby"])
			}), null, 16, _hoisted_1$33), [[vModelDynamic, value.value]])], 2);
		};
	}
});
// src/internal/MenuOpener.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$32 = [
	"data-size",
	"data-style",
	"data-text-weight"
];
// src/internal/MenuOpener.vue
var MenuOpener_default = /*@__PURE__*/ defineComponent({
	__name: "MenuOpener",
	props: {
		label: {},
		size: {},
		appearance: {},
		textWeight: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("button", {
				class: "dads-menu-list-box__opener",
				type: "button",
				"data-js-opener": "",
				"aria-expanded": "false",
				"data-size": __props.size,
				"data-style": __props.appearance,
				"data-text-weight": __props.textWeight
			}, [
				renderSlot(_ctx.$slots, "default"),
				createTextVNode(" " + toDisplayString(__props.label) + " ", 1),
				_cache[0] || (_cache[0] = createElementVNode("svg", {
					class: "dads-menu-list-box__opener-arrow",
					width: "16",
					height: "16",
					viewBox: "0 0 24 24",
					fill: "currentcolor",
					"aria-hidden": "true"
				}, [createElementVNode("path", { d: "m20.5 6.6-8 8-8-8L3.1 8l9.4 9.4L21.9 8l-1.4-1.4Z" })], -1))
			], 8, _hoisted_1$32);
		};
	}
});
// src/LanguageSelector.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$31 = { class: "dads-language-selector" };
var _hoisted_2$26 = { class: "dads-menu-list-box" };
var _hoisted_3$18 = ["id"];
var _hoisted_4$14 = { class: "dads-menu-list" };
var _hoisted_5$9 = {
	class: "dads-menu-list__list",
	"data-js-menu": ""
};
var _hoisted_6$8 = [
	"href",
	"lang",
	"hreflang",
	"data-current",
	"aria-current"
];
var _hoisted_7$6 = { class: "dads-menu-list__label" };
// src/LanguageSelector.vue
var LanguageSelector_default = /*@__PURE__*/ defineComponent({
	__name: "LanguageSelector",
	props: {
		languages: {},
		current: {},
		label: { default: "Language" },
		size: { default: "sm" },
		appearance: { default: "text" },
		textWeight: { default: "normal" }
	},
	setup(__props) {
		prepareCustomElements();
		const id = useId();
		onMounted(() => {
			import("lav-css/components/language-selector.js");
			import("lav-css/components/menu-list-box-motion.js");
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("dads-language-selector", _hoisted_1$31, [createElementVNode("div", _hoisted_2$26, [createVNode(MenuOpener_default, {
				label: __props.label,
				size: __props.size,
				appearance: __props.appearance,
				"text-weight": __props.textWeight,
				"aria-controls": `${unref(id)}-popup`
			}, {
				default: withCtx(() => [..._cache[0] || (_cache[0] = [createElementVNode("svg", {
					class: "dads-menu-list-box__opener-icon",
					width: "24",
					height: "24",
					viewBox: "0 0 24 24",
					fill: "currentcolor",
					"aria-hidden": "true"
				}, [createElementVNode("path", { d: "M12 21.5A9.5 9.5 0 0 1 2.5 12c0-5.2 4.3-9.5 9.5-9.5s9.6 4.3 9.5 9.5c0 5.2-4.3 9.5-9.5 9.5Zm0-1.5c1-1.3 1.7-2.8 2.1-4.3H10c.4 1.5 1 3 2.1 4.3Zm-2-.3c-.8-1.2-1.4-2.6-1.7-4H5c1 2 3 3.5 5.2 4Zm4 0c2.2-.5 4-2 5-4h-3.3c-.4 1.4-1 2.8-1.8 4Zm-9.7-5.5H8a13 13 0 0 1 0-4.4H4.3a8 8 0 0 0 0 4.4Zm5.2 0h5c.2-1.5.2-3 0-4.4h-5c-.2 1.5-.2 3 0 4.4Zm6.5 0h3.7a8 8 0 0 0 0-4.4H16c.2 1.5.2 3 0 4.4Zm-.3-5.9H19c-1-2-3-3.5-5.2-4 .8 1.2 1.4 2.6 1.8 4Zm-5.8 0H14A12 12 0 0 0 12 4a12 12 0 0 0-2.1 4.3Zm-5 0h3.4c.4-1.4 1-2.8 1.8-4-2.3.5-4.1 2-5.2 4Z" })], -1)])]),
				_: 1
			}, 8, [
				"label",
				"size",
				"appearance",
				"text-weight",
				"aria-controls"
			]), createElementVNode("div", {
				id: `${unref(id)}-popup`,
				class: "dads-menu-list-box__popup",
				"data-js-popup": "",
				hidden: ""
			}, [createElementVNode("div", _hoisted_4$14, [createElementVNode("ul", _hoisted_5$9, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.languages, (language) => {
				return openBlock(), createElementBlock("li", { key: language.lang }, [createElementVNode("a", {
					class: "dads-menu-list__item",
					"data-js-menu-item": "",
					href: language.href,
					lang: language.lang,
					hreflang: language.lang,
					"data-type": "box",
					"data-size": "regular",
					"data-current": language.lang === __props.current ? "" : void 0,
					"aria-current": language.lang === __props.current ? "true" : void 0
				}, [_cache[1] || (_cache[1] = createElementVNode("svg", {
					class: "dads-menu-list__front-icon dads-language-selector__check",
					width: "24",
					height: "24",
					viewBox: "0 0 24 24",
					fill: "currentcolor",
					"aria-hidden": "true"
				}, [createElementVNode("path", { d: "m10.6 16.6-4.3-4.3L7.7 11l2.9 2.9 5.7-5.6 1.3 1.4z" })], -1)), createElementVNode("span", _hoisted_7$6, toDisplayString(language.label), 1)], 8, _hoisted_6$8)]);
			}), 128))])])], 8, _hoisted_3$18)])]);
		};
	}
});
// src/Link.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$30 = ["href", "target"];
// src/Link.vue
var Link_default = /*@__PURE__*/ defineComponent({
	__name: "Link",
	props: {
		href: {},
		target: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("a", {
				class: "dads-link",
				href: __props.href,
				target: __props.target
			}, [renderSlot(_ctx.$slots, "default"), __props.target === "_blank" ? (openBlock(), createBlock(NewTabIcon_default, {
				key: 0,
				class: "dads-link__icon"
			})) : createCommentVNode("", true)], 8, _hoisted_1$30);
		};
	}
});
// src/List.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$29 = ["data-marker", "data-spacing"];
// src/List.vue
var List_default = /*@__PURE__*/ defineComponent({
	__name: "List",
	props: {
		marker: {},
		spacing: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("ul", {
				class: "dads-list",
				"data-marker": __props.marker,
				"data-spacing": __props.spacing
			}, [renderSlot(_ctx.$slots, "default")], 8, _hoisted_1$29);
		};
	}
});
// src/MegaMenuBanner.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$28 = ["href", "target"];
var _hoisted_2$25 = [
	"src",
	"width",
	"height"
];
var _hoisted_3$17 = { class: "dads-mega-menu__banner-inner" };
var _hoisted_4$13 = { class: "dads-mega-menu__banner-label" };
// src/MegaMenuBanner.vue
var MegaMenuBanner_default = /*@__PURE__*/ defineComponent({
	__name: "MegaMenuBanner",
	props: {
		label: {},
		href: {},
		target: {},
		image: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("li", null, [createElementVNode("a", {
				class: "dads-mega-menu__banner",
				href: __props.href,
				target: __props.target
			}, [createElementVNode("img", {
				class: "dads-mega-menu__banner-image",
				src: __props.image.src,
				width: __props.image.width,
				height: __props.image.height,
				alt: ""
			}, null, 8, _hoisted_2$25), createElementVNode("span", _hoisted_3$17, [
				renderSlot(_ctx.$slots, "icon"),
				createElementVNode("span", _hoisted_4$13, [createTextVNode(toDisplayString(__props.label) + " ", 1), __props.target === "_blank" ? (openBlock(), createBlock(NewTabIcon_default, {
					key: 0,
					class: "dads-mega-menu__banner-tail-icon"
				})) : createCommentVNode("", true)]),
				_cache[0] || (_cache[0] = createElementVNode("svg", {
					class: "dads-mega-menu__banner-end-icon",
					width: "16",
					height: "16",
					viewBox: "0 0 24 24",
					fill: "currentcolor",
					"aria-hidden": "true"
				}, [createElementVNode("path", { d: "m8 21 9-9-9-9 1.4-1.4L19.8 12 9.4 22.4z" })], -1))
			])], 8, _hoisted_1$28)]);
		};
	}
});
// src/MegaMenuBannerMenu.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$27 = { class: "dads-mega-menu__banner-menu" };
var _hoisted_2$24 = { class: "dads-mega-menu__banner-list" };
// src/MegaMenuBannerMenu.vue
var MegaMenuBannerMenu_default = /*@__PURE__*/ defineComponent({
	__name: "MegaMenuBannerMenu",
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$27, [createElementVNode("ul", _hoisted_2$24, [renderSlot(_ctx.$slots, "default")])]);
		};
	}
});
// src/internal/menu-list.ts
var menuListKey = Symbol("lav-menu-list");
// src/MenuList.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$26 = { class: "dads-menu-list" };
var _hoisted_2$23 = { class: "dads-menu-list__label" };
var _hoisted_3$16 = { class: "dads-menu-list__list" };
// src/MenuList.vue
var MenuList_default = /*@__PURE__*/ defineComponent({
	__name: "MenuList",
	props: {
		heading: {},
		headingLevel: { default: 3 },
		variant: { default: "standard" },
		size: { default: "regular" }
	},
	setup(__props) {
		provide(menuListKey, {
			get variant() {
				return __props.variant;
			},
			get size() {
				return __props.size;
			},
			depth: 0
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$26, [__props.heading ? (openBlock(), createBlock(resolveDynamicComponent(`h${__props.headingLevel}`), {
				key: 0,
				class: "dads-menu-list__title",
				"data-size": __props.size
			}, {
				default: withCtx(() => [createElementVNode("span", _hoisted_2$23, toDisplayString(__props.heading), 1)]),
				_: 1
			}, 8, ["data-size"])) : createCommentVNode("", true), createElementVNode("ul", _hoisted_3$16, [renderSlot(_ctx.$slots, "default")])]);
		};
	}
});
// src/MegaMenuColumn.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$25 = { class: "dads-mega-menu__menu" };
// src/MegaMenuColumn.vue
var MegaMenuColumn_default = /*@__PURE__*/ defineComponent({
	__name: "MegaMenuColumn",
	props: { heading: {} },
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$25, [createVNode(MenuList_default, { heading: __props.heading }, {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 8, ["heading"])]);
		};
	}
});
// src/MegaMenuTitle.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$24 = { class: "dads-mega-menu__title" };
var _hoisted_2$22 = { class: "dads-mega-menu__heading" };
var _hoisted_3$15 = {
	key: 0,
	class: "dads-mega-menu__description"
};
var _hoisted_4$12 = {
	key: 1,
	class: "dads-mega-menu__parent-link"
};
var _hoisted_5$8 = ["href"];
// src/MegaMenuTitle.vue
var MegaMenuTitle_default = /*@__PURE__*/ defineComponent({
	__name: "MegaMenuTitle",
	props: {
		heading: {},
		description: {},
		link: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$24, [
				createElementVNode("h2", _hoisted_2$22, toDisplayString(__props.heading), 1),
				__props.description ? (openBlock(), createElementBlock("p", _hoisted_3$15, toDisplayString(__props.description), 1)) : createCommentVNode("", true),
				__props.link ? (openBlock(), createElementBlock("p", _hoisted_4$12, [createElementVNode("a", {
					class: "dads-link",
					href: __props.link.href
				}, toDisplayString(__props.link.label), 9, _hoisted_5$8)])) : createCommentVNode("", true)
			]);
		};
	}
});
// src/MenuListBox.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$23 = { class: "dads-menu-list-box" };
var _hoisted_2$21 = {
	class: "dads-menu-list-box__popup",
	"data-js-popup": "",
	hidden: ""
};
var _hoisted_3$14 = { class: "dads-menu-list" };
var _hoisted_4$11 = ["id", "aria-labelledby"];
// src/MenuListBox.vue
var MenuListBox_default = /*@__PURE__*/ defineComponent({
	__name: "MenuListBox",
	props: {
		label: {},
		size: { default: "md" },
		appearance: { default: "outlined" },
		textWeight: { default: "normal" }
	},
	setup(__props) {
		prepareCustomElements();
		const id = useId();
		onMounted(() => {
			import("lav-css/components/menu-list-box.js");
			import("lav-css/components/menu-list-box-motion.js");
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("dads-menu-list-box", _hoisted_1$23, [createVNode(MenuOpener_default, {
				id: `${unref(id)}-opener`,
				label: __props.label,
				size: __props.size,
				appearance: __props.appearance,
				"text-weight": __props.textWeight,
				"aria-controls": `${unref(id)}-menu`,
				"aria-haspopup": "menu"
			}, {
				default: withCtx(() => [renderSlot(_ctx.$slots, "icon")]),
				_: 3
			}, 8, [
				"id",
				"label",
				"size",
				"appearance",
				"text-weight",
				"aria-controls"
			]), createElementVNode("div", _hoisted_2$21, [createElementVNode("div", _hoisted_3$14, [createElementVNode("ul", {
				id: `${unref(id)}-menu`,
				class: "dads-menu-list__list",
				"data-js-menu": "",
				role: "menu",
				"aria-labelledby": `${unref(id)}-opener`
			}, [renderSlot(_ctx.$slots, "default")], 8, _hoisted_4$11)])])]);
		};
	}
});
// src/MenuListBoxItem.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$22 = { role: "presentation" };
var _hoisted_2$20 = { class: "dads-menu-list__label" };
// src/MenuListBoxItem.vue
var MenuListBoxItem_default = /*@__PURE__*/ defineComponent({
	__name: "MenuListBoxItem",
	props: { label: {} },
	emits: ["click"],
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("li", _hoisted_1$22, [createElementVNode("button", {
				class: "dads-menu-list__item",
				type: "button",
				"data-type": "box",
				"data-size": "regular",
				role: "menuitem",
				"data-js-menu-item": "",
				onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("click"))
			}, [renderSlot(_ctx.$slots, "icon"), createElementVNode("span", _hoisted_2$20, [createTextVNode(toDisplayString(__props.label) + " ", 1), renderSlot(_ctx.$slots, "tail-icon")])])]);
		};
	}
});
// src/internal/MenuListItemContent.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$21 = { class: "dads-menu-list__label" };
// src/internal/MenuListItemContent.vue
var MenuListItemContent_default = /*@__PURE__*/ defineComponent({
	__name: "MenuListItemContent",
	props: {
		label: {},
		isNewTab: { type: Boolean }
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [renderSlot(_ctx.$slots, "icon"), createElementVNode("span", _hoisted_1$21, [
				createTextVNode(toDisplayString(__props.label) + " ", 1),
				__props.isNewTab ? (openBlock(), createBlock(NewTabIcon_default, {
					key: 0,
					class: "dads-menu-list__tail-icon"
				})) : createCommentVNode("", true),
				renderSlot(_ctx.$slots, "tail-icon")
			])], 64);
		};
	}
});
// src/MenuListItem.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$20 = [
	"data-type",
	"data-size",
	"aria-expanded",
	"data-expanded"
];
var _hoisted_2$19 = ["hidden"];
var _hoisted_3$13 = [
	"href",
	"target",
	"data-type",
	"data-size",
	"data-current",
	"aria-current"
];
// src/MenuListItem.vue
var MenuListItem_default = /*@__PURE__*/ defineComponent({
	__name: "MenuListItem",
	props: /*@__PURE__*/ mergeModels({
		label: {},
		href: {},
		target: {},
		current: { type: Boolean }
	}, {
		"expanded": {
			type: Boolean,
			default: false
		},
		"expandedModifiers": {}
	}),
	emits: ["update:expanded"],
	setup(__props) {
		/** 子メニューを開いているか */
		const expanded = useModel(__props, "expanded");
		const list = inject(menuListKey);
		if (!list) throw new Error("MenuListItemは、MenuListかMegaMenuColumnの中に置いてください。");
		const depth = list.depth + 1;
		provide(menuListKey, {
			get variant() {
				return list.variant;
			},
			get size() {
				return list.size;
			},
			depth
		});
		const initial = expanded.value;
		const button = useTemplateRef("button");
		const isExpanded = (element) => element.getAttribute("aria-expanded") === "true";
		watch(button, (element, _, onCleanup) => {
			if (!element) return;
			sync();
			onCleanup(mirror(element, { attributeFilter: ["aria-expanded"] }, () => {
				expanded.value = isExpanded(element);
			}));
		}, { flush: "post" });
		watch(expanded, sync, { flush: "post" });
		async function sync() {
			const element = button.value;
			if (!element) return;
			const next = expanded.value;
			const { toggleMenuList } = await import("lav-css/components/menu-list.js");
			if (element.isConnected && next !== isExpanded(element)) toggleMenuList(element, next);
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("li", null, [_ctx.$slots.default ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createElementVNode("button", {
				ref_key: "button",
				ref: button,
				class: "dads-menu-list__item",
				type: "button",
				"data-type": unref(list).variant,
				"data-size": unref(list).size,
				"aria-expanded": unref(initial),
				"data-expanded": unref(initial) ? "" : void 0
			}, [createVNode(MenuListItemContent_default, { label: __props.label }, {
				icon: withCtx(() => [renderSlot(_ctx.$slots, "icon")]),
				"tail-icon": withCtx(() => [renderSlot(_ctx.$slots, "tail-icon")]),
				_: 3
			}, 8, ["label"]), _cache[0] || (_cache[0] = createElementVNode("svg", {
				class: "dads-menu-list__end-icon",
				width: "16",
				height: "16",
				viewBox: "0 0 24 24",
				fill: "currentcolor",
				"aria-hidden": "true"
			}, [createElementVNode("path", { d: "M12.5 17.1 3.5 8l1-1 8 8 8-8 1 1-9 9.1Z" })], -1))], 8, _hoisted_1$20), createElementVNode("ul", {
				class: "dads-menu-list__list",
				style: normalizeStyle({ "--menu-list-indentation": depth }),
				hidden: !unref(initial)
			}, [renderSlot(_ctx.$slots, "default")], 12, _hoisted_2$19)], 64)) : (openBlock(), createElementBlock("a", {
				key: 1,
				class: "dads-menu-list__item",
				href: __props.href,
				target: __props.target,
				"data-type": unref(list).variant,
				"data-size": unref(list).size,
				"data-current": __props.current ? "" : void 0,
				"aria-current": __props.current ? "page" : void 0
			}, [createVNode(MenuListItemContent_default, {
				label: __props.label,
				"is-new-tab": __props.target === "_blank"
			}, {
				icon: withCtx(() => [renderSlot(_ctx.$slots, "icon")]),
				"tail-icon": withCtx(() => [renderSlot(_ctx.$slots, "tail-icon")]),
				_: 3
			}, 8, ["label", "is-new-tab"])], 8, _hoisted_3$13))]);
		};
	}
});
// src/ModalDialog.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$19 = { class: "dads-modal-dialog__dialog" };
var _hoisted_2$18 = { class: "dads-modal-dialog__header" };
var _hoisted_3$12 = ["id"];
var _hoisted_4$10 = {
	key: 0,
	class: "dads-modal-dialog__scroll-area"
};
var _hoisted_5$7 = { class: "dads-modal-dialog__body" };
var _hoisted_6$7 = {
	key: 1,
	class: "dads-modal-dialog__body"
};
var _hoisted_7$5 = {
	key: 2,
	class: "dads-modal-dialog__actions",
	style: {
		"display": "flex",
		"flex-wrap": "wrap",
		"justify-content": "end",
		"gap": "0.75rem"
	}
};
// src/ModalDialog.vue
var ModalDialog_default = /*@__PURE__*/ defineComponent({
	__name: "ModalDialog",
	props: /*@__PURE__*/ mergeModels({
		heading: {},
		width: {},
		scroll: { default: "outer" },
		closeButton: {
			type: Boolean,
			default: true
		}
	}, {
		"open": {
			type: Boolean,
			default: false
		},
		"openModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["close"], ["update:open"]),
	setup(__props) {
		const open = useModel(__props, "open");
		const id = useId();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(Dialog_default, {
				open: open.value,
				"onUpdate:open": _cache[1] || (_cache[1] = ($event) => open.value = $event),
				class: "dads-modal-dialog",
				"aria-labelledby": `${unref(id)}-title`,
				"data-scroll": __props.scroll,
				style: normalizeStyle({ "--modal-dialog-width": __props.width }),
				onClose: _cache[2] || (_cache[2] = ($event) => _ctx.$emit("close"))
			}, {
				default: withCtx(() => [createElementVNode("div", _hoisted_1$19, [
					createElementVNode("div", _hoisted_2$18, [createElementVNode("h2", {
						id: `${unref(id)}-title`,
						class: "dads-modal-dialog__heading",
						tabindex: "-1",
						autofocus: ""
					}, toDisplayString(__props.heading), 9, _hoisted_3$12), __props.closeButton ? (openBlock(), createElementBlock("button", {
						key: 0,
						class: "dads-modal-dialog__close",
						type: "button",
						onClick: _cache[0] || (_cache[0] = ($event) => open.value = false)
					}, [createVNode(CloseIcon_default, { class: "dads-modal-dialog__close-icon" }), _cache[3] || (_cache[3] = createTextVNode(" 閉じる ", -1))])) : createCommentVNode("", true)]),
					__props.scroll === "inner" ? (openBlock(), createElementBlock("div", _hoisted_4$10, [createElementVNode("div", _hoisted_5$7, [renderSlot(_ctx.$slots, "default")])])) : (openBlock(), createElementBlock("div", _hoisted_6$7, [renderSlot(_ctx.$slots, "default")])),
					_ctx.$slots.actions ? (openBlock(), createElementBlock("div", _hoisted_7$5, [renderSlot(_ctx.$slots, "actions")])) : createCommentVNode("", true)
				])]),
				_: 3
			}, 8, [
				"open",
				"aria-labelledby",
				"data-scroll",
				"style"
			]);
		};
	}
});
// src/NoticeBlock.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$18 = ["data-style", "data-color"];
var _hoisted_2$17 = { class: "dads-notice-block__body" };
// src/NoticeBlock.vue
var NoticeBlock_default = /*@__PURE__*/ defineComponent({
	__name: "NoticeBlock",
	props: {
		appearance: { default: "fill-solid" },
		color: { default: "light-blue" },
		heading: {},
		headingLevel: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: "dads-notice-block",
				role: "note",
				"data-style": __props.appearance,
				"data-color": __props.color
			}, [__props.heading ? (openBlock(), createBlock(resolveDynamicComponent(__props.headingLevel ? `h${__props.headingLevel}` : "div"), {
				key: 0,
				class: "dads-notice-block__header"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(__props.heading), 1)]),
				_: 1
			})) : createCommentVNode("", true), createElementVNode("div", _hoisted_2$17, [renderSlot(_ctx.$slots, "default")])], 8, _hoisted_1$18);
		};
	}
});
// src/NotificationBanner.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$17 = [
	"data-style",
	"data-type",
	"hidden"
];
var _hoisted_2$16 = ["aria-label", "innerHTML"];
var _hoisted_3$11 = { class: "dads-notification-banner__heading-text" };
var _hoisted_4$9 = ["aria-labelledby"];
var _hoisted_5$6 = ["id"];
var _hoisted_6$6 = {
	class: "dads-notification-banner__mobile-close",
	type: "button"
};
var _hoisted_7$4 = {
	key: 1,
	class: "dads-notification-banner__body"
};
var _hoisted_8$4 = {
	key: 2,
	class: "dads-notification-banner__actions"
};
var info = "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"currentcolor\"/><circle cx=\"12\" cy=\"8\" r=\"1\" fill=\"Canvas\"/><path d=\"M11 11h2v6h-2z\" fill=\"Canvas\"/>";
// src/NotificationBanner.vue
var NotificationBanner_default = /*@__PURE__*/ defineComponent({
	__name: "NotificationBanner",
	props: /*@__PURE__*/ mergeModels({
		heading: {},
		variant: { default: "info-1" },
		appearance: { default: "standard" },
		headingLevel: { default: 2 },
		closeButton: {
			type: Boolean,
			default: true
		}
	}, {
		"open": {
			type: Boolean,
			default: true
		},
		"openModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["close"], ["update:open"]),
	setup(__props, { emit: __emit }) {
		/** 出しているか */
		const open = useModel(__props, "open");
		const emit = __emit;
		const icons = {
			success: ["成功", "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"currentcolor\"/><path d=\"m17.6 9.6-7 7-4.3-4.3L7.7 11l2.9 2.9 5.7-5.6 1.3 1.4Z\" fill=\"Canvas\"/>"],
			error: ["エラー", "<path d=\"M8.25 21 3 15.75v-7.5L8.25 3h7.5L21 8.25v7.5L15.75 21h-7.5Z\" fill=\"currentcolor\"/><path d=\"m12 13.4-2.85 2.85-1.4-1.4L10.6 12 7.75 9.15l1.4-1.4L12 10.6l2.85-2.85 1.4 1.4L13.4 12l2.85 2.85-1.4 1.4L12 13.4Z\" fill=\"Canvas\"/>"],
			warning: ["警告", "<path d=\"M1 21 12 2l11 19H1Z\" fill=\"currentcolor\"/><path d=\"M13 15h-2v-5h2v5Z\" fill=\"Canvas\"/><circle cx=\"12\" cy=\"17\" r=\"1\" fill=\"Canvas\"/>"],
			"info-1": ["インフォメーション", info],
			"info-2": ["インフォメーション", info]
		};
		const id = useId();
		const element = useTemplateRef("element");
		const initial = open.value;
		/** openを変えて閉じ始めた。「閉じる」を押したときは入らない */
		let isRequested = false;
		async function sync() {
			const banner = element.value;
			if (open.value) banner.hidden = false;
			else if (!banner.hidden) {
				isRequested = true;
				const { closeNotificationBanner } = await import("lav-css/components/notification-banner.js");
				closeNotificationBanner(banner);
			}
		}
		watch(open, sync, { flush: "post" });
		onMounted(() => {
			import("lav-css/components/notification-banner.js");
		});
		watch(element, (banner, _, onCleanup) => {
			if (!banner) return;
			onCleanup(mirror(banner, { attributeFilter: ["hidden"] }, () => handleHidden(banner)));
		}, { flush: "post" });
		function handleHidden(banner) {
			if (!banner.hidden) return;
			const isReopened = isRequested && open.value;
			isRequested = false;
			if (isReopened) {
				banner.hidden = false;
				return;
			}
			open.value = false;
			emit("close");
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				ref_key: "element",
				ref: element,
				class: "dads-notification-banner",
				"data-style": __props.appearance,
				"data-type": __props.variant,
				hidden: !unref(initial)
			}, [
				(openBlock(), createBlock(resolveDynamicComponent(`h${__props.headingLevel}`), { class: "dads-notification-banner__heading" }, {
					default: withCtx(() => [(openBlock(), createElementBlock("svg", {
						class: "dads-notification-banner__icon",
						width: "24",
						height: "24",
						viewBox: "0 0 24 24",
						role: "img",
						"aria-label": icons[__props.variant][0],
						innerHTML: icons[__props.variant][1]
					}, null, 8, _hoisted_2$16)), createElementVNode("span", _hoisted_3$11, toDisplayString(__props.heading), 1)]),
					_: 1
				})),
				__props.closeButton ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createElementVNode("button", {
					class: "dads-notification-banner__close",
					type: "button",
					"aria-labelledby": `${unref(id)}-close`
				}, [_cache[0] || (_cache[0] = createElementVNode("svg", {
					class: "dads-notification-banner__close-icon",
					width: "24",
					height: "24",
					viewBox: "0 0 24 24",
					"aria-hidden": "true"
				}, [createElementVNode("path", {
					d: "m6.4 18.6-1-1 5.5-5.6-5.6-5.6 1.1-1 5.6 5.5 5.6-5.6 1 1.1L13 12l5.6 5.6-1 1L12 13l-5.6 5.6Z",
					fill: "currentcolor"
				})], -1)), createElementVNode("span", {
					id: `${unref(id)}-close`,
					class: "dads-notification-banner__close-label"
				}, "閉じる", 8, _hoisted_5$6)], 8, _hoisted_4$9), createElementVNode("button", _hoisted_6$6, [createVNode(CompactCloseIcon_default, { class: "dads-notification-banner__mobile-close-icon" })])], 64)) : createCommentVNode("", true),
				_ctx.$slots.default ? (openBlock(), createElementBlock("div", _hoisted_7$4, [renderSlot(_ctx.$slots, "default")])) : createCommentVNode("", true),
				_ctx.$slots.actions ? (openBlock(), createElementBlock("div", _hoisted_8$4, [renderSlot(_ctx.$slots, "actions")])) : createCommentVNode("", true)
			], 8, _hoisted_1$17);
		};
	}
});
// src/PageNavigation.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$16 = ["aria-label"];
var _hoisted_2$15 = ["data-size"];
var _hoisted_3$10 = { class: "dads-page-navigation__counter" };
var _hoisted_4$8 = ["data-size"];
// src/PageNavigation.vue
var PageNavigation_default = /*@__PURE__*/ defineComponent({
	__name: "PageNavigation",
	props: /*@__PURE__*/ mergeModels({
		total: {},
		variant: { default: "arrow" },
		size: { default: "lg" },
		label: { default: "ページ" }
	}, {
		"page": { default: 1 },
		"pageModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["change"], ["update:page"]),
	setup(__props, { emit: __emit }) {
		/** 今のページ。1から数える */
		const page = useModel(__props, "page");
		const emit = __emit;
		const nav = useTemplateRef("nav");
		const buttonAttrs = computed(() => __props.variant === "arrow" ? { class: "dads-page-navigation__arrow-button" } : {
			class: "dads-button",
			"data-type": __props.variant
		});
		onMounted(() => {
			import("lav-css/components/page-navigation-motion.js");
		});
		async function go(to) {
			page.value = to;
			emit("change", to);
			await nextTick();
			if (!nav.value?.contains(document.activeElement)) nav.value?.querySelector("button")?.focus();
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("nav", {
				ref_key: "nav",
				ref: nav,
				class: "dads-page-navigation",
				"aria-label": __props.label
			}, [
				page.value > 1 ? (openBlock(), createElementBlock("button", mergeProps({ key: 0 }, buttonAttrs.value, {
					type: "button",
					"data-size": __props.size,
					"data-control": "prev",
					onClick: _cache[0] || (_cache[0] = ($event) => go(page.value - 1))
				}), [(openBlock(), createElementBlock("svg", {
					class: normalizeClass(__props.variant === "arrow" ? void 0 : "dads-button__icon"),
					width: "24",
					height: "24",
					viewBox: "0 0 24 24",
					"aria-hidden": "true"
				}, [..._cache[2] || (_cache[2] = [createElementVNode("path", {
					d: "m7.9 12 8-8-1.4-1.4L5.1 12l9.4 9.4 1.4-1.4z",
					fill: "currentcolor"
				}, null, -1)])], 2)), createElementVNode("span", { class: normalizeClass(__props.variant === "arrow" ? "dads-u-visually-hidden" : void 0) }, "前のページ", 2)], 16, _hoisted_2$15)) : createCommentVNode("", true),
				createElementVNode("span", _hoisted_3$10, toDisplayString(page.value) + " / " + toDisplayString(__props.total), 1),
				page.value < __props.total ? (openBlock(), createElementBlock("button", mergeProps({ key: 1 }, buttonAttrs.value, {
					type: "button",
					"data-size": __props.size,
					"data-control": "next",
					onClick: _cache[1] || (_cache[1] = ($event) => go(page.value + 1))
				}), [createElementVNode("span", { class: normalizeClass(__props.variant === "arrow" ? "dads-u-visually-hidden" : void 0) }, "次のページ", 2), (openBlock(), createElementBlock("svg", {
					class: normalizeClass(__props.variant === "arrow" ? void 0 : "dads-button__icon"),
					width: "24",
					height: "24",
					viewBox: "0 0 24 24",
					"aria-hidden": "true"
				}, [..._cache[3] || (_cache[3] = [createElementVNode("path", {
					d: "M9 2.6 7.6 4l8 8-8 8L9 21.4l9.4-9.4z",
					fill: "currentcolor"
				}, null, -1)])], 2))], 16, _hoisted_4$8)) : createCommentVNode("", true)
			], 8, _hoisted_1$16);
		};
	}
});
// src/ProgressIndicator.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$15 = [
	"data-type",
	"^intent",
	"^announce-interval",
	"^value",
	"^active"
];
var _hoisted_2$14 = [
	"width",
	"height",
	"viewBox"
];
var _hoisted_3$9 = ["x2"];
var _hoisted_4$7 = ["x2"];
var _hoisted_5$5 = ["x2"];
var _hoisted_6$5 = [
	"cx",
	"cy",
	"r",
	"stroke-width"
];
var _hoisted_7$3 = [
	"cx",
	"cy",
	"r",
	"stroke-width"
];
var _hoisted_8$3 = [
	"cx",
	"cy",
	"r"
];
var _hoisted_9$3 = {
	class: "dads-progress-indicator__label",
	"data-js-label": ""
};
// src/ProgressIndicator.vue
var ProgressIndicator_default = /*@__PURE__*/ defineComponent({
	__name: "ProgressIndicator",
	props: {
		label: { default: "読み込み中" },
		value: {},
		active: {
			type: Boolean,
			default: true
		},
		shape: { default: "circle" },
		variant: { default: "stacked" },
		announce: {
			type: Boolean,
			default: false
		},
		announceInterval: { default: 5 }
	},
	setup(__props) {
		prepareCustomElements();
		const isSmall = computed(() => __props.variant === "inlined");
		const width = computed(() => {
			if (__props.shape === "line") return isSmall.value ? 80 : 240;
			return isSmall.value ? 24 : 48;
		});
		const height = computed(() => __props.shape === "line" ? 4 : width.value);
		const center = computed(() => width.value / 2);
		const radius = computed(() => isSmall.value ? 8 : 22);
		const stroke = computed(() => isSmall.value ? 3 : 4);
		onMounted(() => {
			import("lav-css/components/progress-indicator.js");
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("dads-progress-indicator", {
				class: "dads-progress-indicator",
				"data-type": __props.variant,
				"^intent": __props.announce ? "explicit" : "passive",
				"^announce-interval": __props.announceInterval,
				"^value": __props.value,
				"^active": __props.active ? "" : void 0
			}, [(openBlock(), createElementBlock("svg", {
				class: normalizeClass(`dads-progress-indicator__${__props.shape === "line" ? "linear" : "spinner"}`),
				"data-js-indicator": "",
				width: width.value,
				height: height.value,
				viewBox: `0 0 ${width.value} ${height.value}`,
				stroke: "currentcolor",
				fill: "none",
				"aria-hidden": "true"
			}, [__props.shape === "line" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
				createElementVNode("line", {
					class: "dads-progress-indicator__track",
					x1: "0",
					y1: "2",
					x2: width.value,
					y2: "2",
					"stroke-width": "4"
				}, null, 8, _hoisted_3$9),
				createElementVNode("line", {
					class: "dads-progress-indicator__bar",
					x1: "0",
					y1: "2",
					x2: width.value,
					y2: "2",
					"stroke-width": "4",
					pathLength: "100"
				}, null, 8, _hoisted_4$7),
				createElementVNode("line", {
					class: "dads-progress-indicator__border",
					x1: "0",
					y1: "3.5",
					x2: width.value,
					y2: "3.5",
					"stroke-width": "1"
				}, null, 8, _hoisted_5$5)
			], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
				createElementVNode("circle", {
					class: "dads-progress-indicator__track",
					cx: center.value,
					cy: center.value,
					r: radius.value,
					"stroke-width": stroke.value
				}, null, 8, _hoisted_6$5),
				createElementVNode("g", null, [createElementVNode("g", null, [createElementVNode("circle", {
					class: "dads-progress-indicator__bar",
					cx: center.value,
					cy: center.value,
					r: radius.value,
					"stroke-width": stroke.value,
					pathLength: "100"
				}, null, 8, _hoisted_7$3)])]),
				createElementVNode("circle", {
					class: "dads-progress-indicator__border",
					cx: center.value,
					cy: center.value,
					r: radius.value + 1.5,
					"stroke-width": "1"
				}, null, 8, _hoisted_8$3)
			], 64))], 10, _hoisted_2$14)), createElementVNode("span", _hoisted_9$3, [createTextVNode(toDisplayString(__props.label), 1), _cache[0] || (_cache[0] = createElementVNode("span", {
				class: "dads-progress-indicator__percentage",
				"data-js-percentage": ""
			}, null, -1))])], 8, _hoisted_1$15);
		};
	}
});
// src/Radio.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$14 = ["data-size"];
var _hoisted_2$13 = { class: "dads-radio__radio" };
var _hoisted_3$8 = [
	"name",
	"aria-invalid",
	"value"
];
var _hoisted_4$6 = {
	key: 0,
	class: "dads-radio__label"
};
// src/Radio.vue
var Radio_default = /*@__PURE__*/ defineComponent({
	inheritAttrs: false,
	__name: "Radio",
	props: /*@__PURE__*/ mergeModels({
		value: {},
		size: { default: "md" }
	}, {
		"modelValue": {},
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props, { expose: __expose }) {
		/** 選んだ項目のvalue。同じ変数を渡したラジオボタンが、1つのグループになる */
		const selected = useModel(__props, "modelValue");
		const control = useFormControl();
		const element = useTemplateRef("element");
		__expose({ 
		/** 中のinput */
element });
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("label", {
				class: normalizeClass(["dads-radio", _ctx.$attrs.class]),
				"data-size": __props.size
			}, [createElementVNode("span", _hoisted_2$13, [withDirectives(createElementVNode("input", mergeProps({
				name: unref(control)?.name,
				"aria-invalid": unref(control)?.invalid || void 0
			}, unref(omit)(_ctx.$attrs, "class"), {
				ref_key: "element",
				ref: element,
				"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => selected.value = $event),
				class: "dads-radio__input",
				type: "radio",
				value: __props.value
			}), null, 16, _hoisted_3$8), [[vModelRadio, selected.value]])]), _ctx.$slots.default ? (openBlock(), createElementBlock("span", _hoisted_4$6, [renderSlot(_ctx.$slots, "default")])) : createCommentVNode("", true)], 10, _hoisted_1$14);
		};
	}
});
// src/ResourceList.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$13 = ["data-style", "data-interaction"];
var _hoisted_2$12 = {
	key: 0,
	class: "dads-checkbox",
	"data-size": "md"
};
var _hoisted_3$7 = { class: "dads-checkbox__checkbox" };
var _hoisted_4$5 = [
	"id",
	"name",
	"value",
	"disabled"
];
var _hoisted_5$4 = {
	key: 1,
	class: "dads-radio",
	"data-size": "md"
};
var _hoisted_6$4 = { class: "dads-radio__radio" };
var _hoisted_7$2 = [
	"id",
	"name",
	"value",
	"disabled"
];
var _hoisted_8$2 = { class: "dads-resource-list__contents" };
var _hoisted_9$2 = ["for"];
var _hoisted_10$1 = ["href"];
var _hoisted_11$1 = {
	key: 0,
	class: "dads-resource-list__label"
};
var _hoisted_12 = {
	key: 1,
	class: "dads-resource-list__support"
};
var _hoisted_13 = {
	key: 2,
	class: "dads-resource-list__sub"
};
var _hoisted_14 = {
	key: 0,
	class: "dads-resource-list__action"
};
// src/ResourceList.vue
var ResourceList_default = /*@__PURE__*/ defineComponent({
	__name: "ResourceList",
	props: /*@__PURE__*/ mergeModels({
		heading: {},
		headingLevel: { default: 3 },
		appearance: { default: "frame" },
		href: {},
		select: {},
		name: {},
		value: {},
		disabled: { type: Boolean },
		whole: {
			type: Boolean,
			default: true
		},
		label: {},
		support: {},
		sub: {}
	}, {
		"modelValue": {},
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props) {
		const selected = useModel(__props, "modelValue");
		const id = useId();
		const wholeLink = computed(() => __props.href !== void 0 && __props.whole && !__props.select);
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: "dads-resource-list",
				"data-style": __props.appearance,
				"data-interaction": __props.select && __props.whole ? "whole" : void 0
			}, [(openBlock(), createBlock(resolveDynamicComponent(wholeLink.value ? "a" : "div"), {
				class: "dads-resource-list__body",
				href: wholeLink.value ? __props.href : void 0
			}, {
				default: withCtx(() => [
					__props.select === "checkbox" ? (openBlock(), createElementBlock("span", _hoisted_2$12, [createElementVNode("span", _hoisted_3$7, [withDirectives(createElementVNode("input", {
						id: `${unref(id)}-input`,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => selected.value = $event),
						class: "dads-checkbox__input",
						type: "checkbox",
						name: __props.name,
						value: __props.value,
						disabled: __props.disabled
					}, null, 8, _hoisted_4$5), [[vModelCheckbox, selected.value]])])])) : __props.select === "radio" ? (openBlock(), createElementBlock("span", _hoisted_5$4, [createElementVNode("span", _hoisted_6$4, [withDirectives(createElementVNode("input", {
						id: `${unref(id)}-input`,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => selected.value = $event),
						class: "dads-radio__input",
						type: "radio",
						name: __props.name,
						value: __props.value,
						disabled: __props.disabled
					}, null, 8, _hoisted_7$2), [[vModelRadio, selected.value]])])])) : createCommentVNode("", true),
					renderSlot(_ctx.$slots, "icon"),
					createElementVNode("div", _hoisted_8$2, [
						(openBlock(), createBlock(resolveDynamicComponent(`h${__props.headingLevel}`), { class: "dads-resource-list__title" }, {
							default: withCtx(() => [__props.select ? (openBlock(), createElementBlock("label", {
								key: 0,
								for: `${unref(id)}-input`
							}, toDisplayString(__props.heading), 9, _hoisted_9$2)) : __props.href !== void 0 && !__props.whole ? (openBlock(), createElementBlock("a", {
								key: 1,
								href: __props.href
							}, toDisplayString(__props.heading), 9, _hoisted_10$1)) : (openBlock(), createElementBlock(Fragment, { key: 2 }, [createTextVNode(toDisplayString(__props.heading), 1)], 64))]),
							_: 1
						})),
						__props.label ? (openBlock(), createElementBlock("div", _hoisted_11$1, [createElementVNode("p", null, toDisplayString(__props.label), 1)])) : createCommentVNode("", true),
						__props.support ? (openBlock(), createElementBlock("div", _hoisted_12, [createElementVNode("p", null, toDisplayString(__props.support), 1)])) : createCommentVNode("", true)
					]),
					__props.sub ? (openBlock(), createElementBlock("div", _hoisted_13, [createElementVNode("p", null, toDisplayString(__props.sub), 1)])) : createCommentVNode("", true)
				]),
				_: 3
			}, 8, ["href"])), _ctx.$slots.action ? (openBlock(), createElementBlock("div", _hoisted_14, [renderSlot(_ctx.$slots, "action")])) : createCommentVNode("", true)], 8, _hoisted_1$13);
		};
	}
});
// src/ScrollShadow.vue
var ScrollShadow_default = /*@__PURE__*/ defineComponent({
	__name: "ScrollShadow",
	props: { padding: { default: "0px" } },
	setup(__props) {
		prepareCustomElements();
		onMounted(() => {
			import("lav-css/components/scroll-shadow.js");
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("dads-scroll-shadow", { style: normalizeStyle({ "--scroll-shadow-padding": __props.padding }) }, [renderSlot(_ctx.$slots, "default")], 4);
		};
	}
});
// src/SearchBox.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$12 = ["data-size"];
var _hoisted_2$11 = { class: "dads-search-box__fields" };
var _hoisted_3$6 = {
	key: 0,
	class: "dads-search-box__select"
};
var _hoisted_4$4 = ["name", "disabled"];
var _hoisted_5$3 = ["value"];
var _hoisted_6$3 = { class: "dads-search-box__input" };
var _hoisted_7$1 = { class: "dads-u-visually-hidden" };
var _hoisted_8$1 = ["disabled"];
var _hoisted_9$1 = {
	class: "dads-search-box__detail-actions",
	style: { "margin-top": "1.5rem" }
};
// src/SearchBox.vue
var SearchBox_default = /*@__PURE__*/ defineComponent({
	inheritAttrs: false,
	__name: "SearchBox",
	props: /*@__PURE__*/ mergeModels({
		size: { default: "lg" },
		label: { default: "検索" },
		buttonLabel: { default: "検索" },
		scopes: {},
		scopeLabel: { default: "検索対象" },
		scopeName: {},
		detailLabel: { default: "詳細検索" },
		disabled: { type: Boolean }
	}, {
		"modelValue": {},
		"modelModifiers": {},
		"scope": {},
		"scopeModifiers": {},
		"detailOpen": {
			type: Boolean,
			default: false
		},
		"detailOpenModifiers": {}
	}),
	emits: [
		"update:modelValue",
		"update:scope",
		"update:detailOpen"
	],
	setup(__props, { expose: __expose }) {
		const value = useModel(__props, "modelValue");
		const scope = useModel(__props, "scope");
		const detailOpen = useModel(__props, "detailOpen");
		const element = useTemplateRef("element");
		__expose({ 
		/** 中のinput */
element });
		onMounted(() => {
			if (scope.value === void 0 && __props.scopes?.length) scope.value = __props.scopes[0].value;
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(["dads-search-box", _ctx.$attrs.class]),
				"data-size": __props.size
			}, [
				createElementVNode("div", _hoisted_2$11, [__props.scopes ? (openBlock(), createElementBlock("label", _hoisted_3$6, [
					createElementVNode("span", null, toDisplayString(__props.scopeLabel), 1),
					withDirectives(createElementVNode("select", {
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => scope.value = $event),
						name: __props.scopeName,
						autocomplete: "off",
						disabled: __props.disabled
					}, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.scopes, (option) => {
						return openBlock(), createElementBlock("option", {
							key: option.value,
							value: option.value
						}, toDisplayString(option.label), 9, _hoisted_5$3);
					}), 128))], 8, _hoisted_4$4), [[vModelSelect, scope.value]]),
					_cache[3] || (_cache[3] = createElementVNode("svg", {
						width: "16",
						height: "16",
						viewBox: "0 0 24 24",
						"aria-hidden": "true"
					}, [createElementVNode("path", {
						d: "M12 17L3 8L4 7L12 15L20 7L21 8L12 17Z",
						fill: "currentcolor"
					})], -1))
				])) : createCommentVNode("", true), createElementVNode("label", _hoisted_6$3, [
					_cache[4] || (_cache[4] = createElementVNode("svg", {
						width: "24",
						height: "24",
						viewBox: "0 0 24 24",
						fill: "currentcolor",
						"aria-hidden": "true"
					}, [createElementVNode("path", { d: "m21 20.5-6-6a7.4 7.4 0 0 0 1.9-5A7.4 7.4 0 0 0 9.5 2 7.5 7.5 0 1 0 14 15.5l6 6 1-1ZM3.5 9.5a6 6 0 0 1 6-6 6 6 0 0 1 6 6 6 6 0 0 1-6 6 6 6 0 0 1-6-6Z" })], -1)),
					createElementVNode("span", _hoisted_7$1, toDisplayString(__props.label), 1),
					withDirectives(createElementVNode("input", mergeProps({ autocomplete: "off" }, unref(omit)(_ctx.$attrs, "class"), {
						ref_key: "element",
						ref: element,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => value.value = $event),
						type: "search",
						disabled: __props.disabled
					}), null, 16, _hoisted_8$1), [[vModelText, value.value]])
				])]),
				_ctx.$slots.detail ? (openBlock(), createBlock(Disclosure_default, {
					key: 0,
					open: detailOpen.value,
					"onUpdate:open": _cache[2] || (_cache[2] = ($event) => detailOpen.value = $event),
					class: "dads-search-box__detail",
					summary: __props.detailLabel
				}, {
					default: withCtx(() => [renderSlot(_ctx.$slots, "detail"), createElementVNode("div", _hoisted_9$1, [createVNode(Button_default, {
						type: "submit",
						size: __props.size
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(__props.buttonLabel), 1)]),
						_: 1
					}, 8, ["size"])])]),
					_: 3
				}, 8, ["open", "summary"])) : createCommentVNode("", true),
				createVNode(Button_default, {
					type: "submit",
					size: __props.size
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.buttonLabel), 1)]),
					_: 1
				}, 8, ["size"])
			], 10, _hoisted_1$12);
		};
	}
});
// src/Select.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$11 = { class: "dads-select__control" };
var _hoisted_2$10 = [
	"id",
	"aria-invalid",
	"data-size",
	"aria-describedby"
];
// src/Select.vue
var Select_default = /*@__PURE__*/ defineComponent({
	inheritAttrs: false,
	__name: "Select",
	props: /*@__PURE__*/ mergeModels({ size: { default: "md" } }, {
		"modelValue": {},
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props, { expose: __expose }) {
		const value = useModel(__props, "modelValue");
		const control = useFormControl();
		const element = useTemplateRef("element");
		__expose({ 
		/** 中のselect */
element });
		onMounted(() => {
			if (value.value !== void 0) return;
			const options = [...element.value.options];
			const first = options.find((option) => option.defaultSelected) ?? options[0];
			if (!first) return;
			first.selected = true;
			value.value = "_value" in first ? first._value : first.value;
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("span", { class: normalizeClass(["dads-select", _ctx.$attrs.class]) }, [createElementVNode("span", _hoisted_1$11, [withDirectives(createElementVNode("select", mergeProps({
				id: unref(control)?.id,
				"aria-invalid": unref(control)?.invalid || void 0
			}, unref(omit)(_ctx.$attrs, "class"), {
				ref_key: "element",
				ref: element,
				"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => value.value = $event),
				class: "dads-select__select",
				"data-size": __props.size,
				"aria-describedby": unref(joinIds)(unref(control)?.describedby, _ctx.$attrs["aria-describedby"])
			}), [renderSlot(_ctx.$slots, "default")], 16, _hoisted_2$10), [[vModelSelect, value.value]]), _cache[1] || (_cache[1] = createElementVNode("svg", {
				class: "dads-select__chevron",
				width: "16",
				height: "16",
				viewBox: "0 0 24 24",
				"aria-hidden": "true"
			}, [createElementVNode("path", {
				d: "M12 17L3 8L4 7L12 15L20 7L21 8L12 17Z",
				fill: "currentcolor"
			})], -1))])], 2);
		};
	}
});
// src/StepNavigation.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$10 = {
	key: 0,
	class: "dads-u-visually-hidden"
};
var _hoisted_2$9 = [
	"data-state",
	"aria-current",
	"data-first",
	"data-last"
];
var _hoisted_3$5 = { class: "dads-step-navigation__number" };
var _hoisted_4$3 = {
	key: 0,
	class: "dads-step-navigation__state-icon"
};
var _hoisted_5$2 = {
	class: "dads-step-navigation__state-check",
	width: "24",
	height: "24",
	viewBox: "0 0 24 24",
	"aria-hidden": "true"
};
var _hoisted_6$2 = {
	key: 0,
	class: "dads-step-navigation__check-ring",
	cx: "12",
	cy: "12",
	r: "10.25",
	"stroke-width": "1.5"
};
var _hoisted_7 = {
	key: 1,
	class: "dads-step-navigation__state-icon"
};
var _hoisted_8 = {
	width: "24",
	height: "24",
	viewBox: "0 0 24 24",
	"aria-hidden": "true"
};
var _hoisted_9 = ["d"];
var _hoisted_10 = { class: "dads-step-navigation__title" };
var _hoisted_11 = {
	key: 0,
	class: "dads-step-navigation__description"
};
// src/StepNavigation.vue
var StepNavigation_default = /*@__PURE__*/ defineComponent({
	__name: "StepNavigation",
	props: {
		steps: {},
		current: {},
		orientation: { default: "horizontal" },
		size: { default: "normal" }
	},
	setup(__props) {
		const icons = {
			editing: "M5.8 20c-.5 0-1-.2-1.3-.5-.3-.4-.5-.8-.5-1.3V5.6c0-.5.2-.9.5-1.3.4-.3.8-.5 1.3-.5h8L12 5.6H5.8v12.6h12.6V12l1.8-1.8v8c0 .5-.2 1-.5 1.3-.4.3-.8.5-1.3.5H5.8Zm3.6-5.4v-3.8l8.3-8.3a1.8 1.8 0 0 1 2.5 0l1.3 1.3.4.6a1.7 1.7 0 0 1 0 1.3c-.1.3-.2.5-.4.6l-8.3 8.3H9.4Zm1.8-1.8h1.3l5.2-5.2L17 7l-.7-.7-5.2 5.2v1.3Z",
			error: "M1 21 12 2l11 19H1Zm3.5-2h15L12 6 4.5 19Zm7.5-1c.3 0 .5-.1.7-.3.2-.2.3-.4.3-.7a1 1 0 0 0-.3-.7 1 1 0 0 0-.7-.3 1 1 0 0 0-.7.3 1 1 0 0 0-.3.7c0 .3.1.5.3.7.2.2.4.3.7.3Zm-1-3h2v-5h-2v5Z"
		};
		const labels = {
			done: "済み",
			"completed-1": "完了",
			"completed-2": "完了",
			editing: "編集中",
			error: "エラー",
			skipped: "スキップされました",
			reached: ""
		};
		function stateOf(step, number) {
			if (step.state || __props.current === void 0 || number > __props.current) return step.state;
			return number === __props.current ? "reached" : "done";
		}
		const items = computed(() => __props.steps.map((step, i) => {
			const state = stateOf(step, i + 1);
			return {
				...step,
				state,
				isChecked: state === "done" || state === "completed-1" || state === "completed-2",
				icon: state && icons[state],
				stateLabel: state && labels[state]
			};
		}));
		return (_ctx, _cache) => {
			return openBlock(), createBlock(resolveDynamicComponent(__props.steps.some((step) => step.href !== void 0) ? "nav" : "div"), {
				class: "dads-step-navigation",
				"data-orientation": __props.orientation,
				"data-size": __props.size
			}, {
				default: withCtx(() => [__props.current !== void 0 ? (openBlock(), createElementBlock("p", _hoisted_1$10, " 全" + toDisplayString(__props.steps.length) + "ステップ中、" + toDisplayString(__props.current) + "ステップ目 ", 1)) : createCommentVNode("", true), createElementVNode("ul", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(items.value, (step, i) => {
					return openBlock(), createElementBlock("li", {
						key: i,
						class: "dads-step-navigation__step",
						"data-state": step.state,
						"aria-current": i + 1 === __props.current ? "true" : void 0,
						"data-first": i === 0 ? "" : void 0,
						"data-last": i === items.value.length - 1 ? "" : void 0
					}, [(openBlock(), createBlock(resolveDynamicComponent(step.href === void 0 ? "span" : "a"), {
						class: "dads-step-navigation__header",
						href: step.href
					}, {
						default: withCtx(() => [
							_cache[2] || (_cache[2] = createElementVNode("span", { class: "dads-u-visually-hidden" }, "ステップ", -1)),
							createElementVNode("span", _hoisted_3$5, [
								createTextVNode(toDisplayString(i + 1) + " ", 1),
								step.isChecked ? (openBlock(), createElementBlock("span", _hoisted_4$3, [(openBlock(), createElementBlock("svg", _hoisted_5$2, [
									_cache[0] || (_cache[0] = createElementVNode("circle", {
										cx: "12",
										cy: "12",
										r: "12"
									}, null, -1)),
									step.state !== "done" ? (openBlock(), createElementBlock("circle", _hoisted_6$2)) : createCommentVNode("", true),
									_cache[1] || (_cache[1] = createElementVNode("path", { d: "M10 17.5 19.8 8l-1.5-1.5-8.1 8-4.1-4L4.5 12l5.6 5.5Z" }, null, -1))
								]))])) : step.icon ? (openBlock(), createElementBlock("span", _hoisted_7, [(openBlock(), createElementBlock("svg", _hoisted_8, [createElementVNode("path", { d: step.icon }, null, 8, _hoisted_9)]))])) : createCommentVNode("", true),
								step.stateLabel ? (openBlock(), createElementBlock("span", {
									key: 2,
									class: normalizeClass(step.icon ? "dads-step-navigation__state-label" : "dads-u-visually-hidden")
								}, toDisplayString(step.stateLabel), 3)) : createCommentVNode("", true)
							]),
							createElementVNode("span", _hoisted_10, toDisplayString(step.heading), 1)
						]),
						_: 2
					}, 1032, ["href"])), step.description ? (openBlock(), createElementBlock("p", _hoisted_11, toDisplayString(step.description), 1)) : createCommentVNode("", true)], 8, _hoisted_2$9);
				}), 128))])]),
				_: 1
			}, 8, ["data-orientation", "data-size"]);
		};
	}
});
// src/SwitchMode.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$9 = { class: "dads-switch-mode" };
var _hoisted_2$8 = ["aria-checked", "disabled"];
var _hoisted_3$4 = { class: "dads-switch-mode__label" };
var _hoisted_4$2 = {
	key: 0,
	class: "dads-switch-mode__control",
	viewBox: "0 0 60 28",
	width: "60",
	height: "28",
	"aria-hidden": "true"
};
// src/SwitchMode.vue
var SwitchMode_default = /*@__PURE__*/ defineComponent({
	__name: "SwitchMode",
	props: /*@__PURE__*/ mergeModels({
		options: {},
		disabled: { type: Boolean }
	}, {
		"modelValue": {},
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props) {
		/** 選んでいるモード。書かなければ1つ目 */
		const value = useModel(__props, "modelValue");
		const current = computed(() => value.value === void 0 ? __props.options[0].value : value.value);
		function toggle() {
			value.value = __props.options[0].value === current.value ? __props.options[1].value : __props.options[0].value;
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("span", _hoisted_1$9, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.options, (option, i) => {
				return openBlock(), createElementBlock(Fragment, { key: i }, [createElementVNode("button", {
					class: "dads-switch-mode__option",
					type: "button",
					role: "switch",
					"aria-checked": option.value === current.value,
					disabled: __props.disabled,
					onClick: toggle
				}, [createElementVNode("span", _hoisted_3$4, toDisplayString(option.label), 1)], 8, _hoisted_2$8), i === 0 ? (openBlock(), createElementBlock("svg", _hoisted_4$2, [..._cache[0] || (_cache[0] = [createElementVNode("rect", {
					class: "dads-switch-mode__rail",
					x: "7",
					y: "7",
					width: "46",
					height: "14",
					rx: "7",
					"stroke-width": "2"
				}, null, -1), createElementVNode("circle", {
					class: "dads-switch-mode__thumb",
					cx: "14",
					cy: "14",
					r: "13",
					"stroke-width": "2"
				}, null, -1)])])) : createCommentVNode("", true)], 64);
			}), 128))]);
		};
	}
});
// src/SwitchOnOff.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$8 = [
	"id",
	"disabled",
	"aria-checked",
	"aria-describedby"
];
var _hoisted_2$7 = [
	"name",
	"value",
	"disabled"
];
// src/SwitchOnOff.vue
var SwitchOnOff_default = /*@__PURE__*/ defineComponent({
	inheritAttrs: false,
	__name: "SwitchOnOff",
	props: /*@__PURE__*/ mergeModels({
		name: {},
		value: { default: "on" },
		disabled: { type: Boolean }
	}, {
		"modelValue": {
			type: Boolean,
			default: false
		},
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props, { expose: __expose }) {
		const checked = useModel(__props, "modelValue");
		const control = useFormControl();
		const element = useTemplateRef("element");
		__expose({ 
		/** 中のbutton */
element });
		function toggle(event) {
			const button = event.currentTarget;
			if (event.defaultPrevented || button.getAttribute("aria-disabled") === "true") return;
			checked.value = !checked.value;
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("span", { class: normalizeClass(["dads-switch-on-off", _ctx.$attrs.class]) }, [createElementVNode("button", mergeProps({ id: unref(control)?.id }, unref(omit)(_ctx.$attrs, "class"), {
				ref_key: "element",
				ref: element,
				class: "dads-switch-on-off__button",
				type: "button",
				role: "switch",
				disabled: __props.disabled,
				"aria-checked": checked.value,
				"aria-describedby": unref(joinIds)(unref(control)?.describedby, _ctx.$attrs["aria-describedby"]),
				onClick: toggle
			}), [..._cache[0] || (_cache[0] = [createStaticVNode("<svg class=\"dads-switch-on-off__track\" viewBox=\"0 0 56 36\" width=\"56\" height=\"36\" aria-hidden=\"true\"><rect class=\"dads-switch-on-off__rail\" x=\"1\" y=\"1\" width=\"54\" height=\"34\" rx=\"17\" stroke-width=\"2\"></rect><g class=\"dads-switch-on-off__thumb\"><circle cx=\"18\" cy=\"18\" r=\"12\" fill=\"currentcolor\"></circle><path class=\"dads-switch-on-off__icon\" d=\"M16.4 22.3l-4.1-4.1 1.2-1.3 2.9 2.9 6-6.1 1.3 1.2z\"></path></g></svg>", 1)])], 16, _hoisted_1$8), __props.name && checked.value ? (openBlock(), createElementBlock("input", {
				key: 0,
				type: "hidden",
				name: __props.name,
				value: __props.value,
				disabled: __props.disabled
			}, null, 8, _hoisted_2$7)) : createCommentVNode("", true)], 2);
		};
	}
});
// src/Tab.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$7 = ["data-position"];
var _hoisted_2$6 = [
	"id",
	"role",
	"tabindex",
	"aria-labelledby",
	"hidden"
];
var _hoisted_3$3 = ["aria-label"];
var _hoisted_4$1 = [
	"href",
	"aria-current",
	"onClick"
];
var _hoisted_5$1 = ["aria-label"];
var _hoisted_6$1 = [
	"id",
	"aria-selected",
	"aria-controls",
	"tabindex",
	"onClick",
	"onKeydown"
];
// src/Tab.vue
var Tab_default = /*@__PURE__*/ defineComponent({
	__name: "Tab",
	props: /*@__PURE__*/ mergeModels({
		label: {},
		tabs: {},
		position: { default: "top" },
		keys: { default: "arrow" },
		headingLevel: { default: 3 },
		activation: { default: "auto" }
	}, {
		"selected": {},
		"selectedModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["change"], ["update:selected"]),
	setup(__props, { emit: __emit }) {
		/** 選んでいるタブの id。書かなければ最初のタブ */
		const selected = useModel(__props, "selected");
		const emit = __emit;
		const id = useId();
		const panels = useTemplateRef("panels");
		const index = computed(() => Math.max(__props.tabs.findIndex((tab) => tab.id === selected.value), 0));
		onMounted(() => {
			import("lav-css/components/tab-motion.js");
		});
		function select(to) {
			if (to === index.value) return;
			selected.value = __props.tabs[to].id;
			emit("change", __props.tabs[to].id);
		}
		async function openPanel(to) {
			select(to);
			await nextTick();
			((panels.value?.[0]?.children[to])?.firstElementChild)?.focus();
		}
		function handleKeydown(event, from) {
			const last = __props.tabs.length - 1;
			const to = {
				ArrowLeft: from === 0 ? last : from - 1,
				ArrowUp: from === 0 ? last : from - 1,
				ArrowRight: from === last ? 0 : from + 1,
				ArrowDown: from === last ? 0 : from + 1,
				Home: 0,
				End: last
			}[event.key];
			if (to === void 0) return;
			event.preventDefault();
			event.currentTarget.parentElement.children[to].focus();
			if (__props.activation === "auto") select(to);
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: "dads-tab",
				"data-position": __props.position
			}, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.position === "bottom" ? ["panels", "list"] : ["list", "panels"], (part) => {
				return openBlock(), createElementBlock(Fragment, { key: part }, [part === "panels" ? (openBlock(), createElementBlock("div", {
					key: 0,
					ref_for: true,
					ref_key: "panels",
					ref: panels,
					class: "dads-tab__panels"
				}, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.tabs, (tab, i) => {
					return openBlock(), createElementBlock("div", {
						id: `${unref(id)}-panel-${tab.id}`,
						key: tab.id,
						class: "dads-tab__panel",
						role: __props.keys === "arrow" ? "tabpanel" : void 0,
						tabindex: __props.keys === "arrow" ? 0 : void 0,
						"aria-labelledby": __props.keys === "arrow" ? `${unref(id)}-tab-${tab.id}` : void 0,
						hidden: i !== index.value
					}, [__props.keys === "tab" ? (openBlock(), createBlock(resolveDynamicComponent(`h${__props.headingLevel}`), {
						key: 0,
						class: "dads-u-visually-hidden",
						tabindex: "-1"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(tab.label), 1)]),
						_: 2
					}, 1024)) : createCommentVNode("", true), renderSlot(_ctx.$slots, "panel", { tab })], 8, _hoisted_2$6);
				}), 128))], 512)) : __props.keys === "tab" ? (openBlock(), createElementBlock("ul", {
					key: 1,
					class: "dads-tab__list",
					"aria-label": __props.label
				}, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.tabs, (tab, i) => {
					return openBlock(), createElementBlock("li", { key: tab.id }, [createElementVNode("a", {
						class: "dads-tab__tab",
						href: `#${unref(id)}-panel-${tab.id}`,
						"aria-current": i === index.value ? "true" : void 0,
						onClick: withModifiers(($event) => openPanel(i), ["prevent"])
					}, [createElementVNode("span", null, toDisplayString(tab.label), 1)], 8, _hoisted_4$1)]);
				}), 128))], 8, _hoisted_3$3)) : (openBlock(), createElementBlock("div", {
					key: 2,
					class: "dads-tab__list",
					role: "tablist",
					"aria-label": __props.label
				}, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.tabs, (tab, i) => {
					return openBlock(), createElementBlock("button", {
						id: `${unref(id)}-tab-${tab.id}`,
						key: tab.id,
						class: "dads-tab__tab",
						type: "button",
						role: "tab",
						"aria-selected": i === index.value,
						"aria-controls": `${unref(id)}-panel-${tab.id}`,
						tabindex: i === index.value ? 0 : -1,
						onClick: ($event) => select(i),
						onKeydown: ($event) => handleKeydown($event, i)
					}, [createElementVNode("span", null, toDisplayString(tab.label), 1)], 40, _hoisted_6$1);
				}), 128))], 8, _hoisted_5$1))], 64);
			}), 128))], 8, _hoisted_1$7);
		};
	}
});
// src/Table.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$6 = { style: { "--scroll-shadow-padding": "0px" } };
var _hoisted_2$5 = {
	key: 0,
	class: "dads-table__caption"
};
var _hoisted_3$2 = ["data-width", "data-cell-border"];
// src/Table.vue
var Table_default = /*@__PURE__*/ defineComponent({
	inheritAttrs: false,
	__name: "Table",
	props: {
		size: {},
		width: {},
		cellBorder: { type: [Boolean, String] },
		rowStripe: { type: Boolean },
		rowHoverHighlight: { type: Boolean },
		selectable: { type: Boolean },
		caption: {}
	},
	setup(__props) {
		const border = computed(() => __props.cellBorder === true ? "" : __props.cellBorder || void 0);
		prepareCustomElements();
		onMounted(() => {
			import("lav-css/components/scroll-shadow.js");
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("dads-scroll-shadow", _hoisted_1$6, [(openBlock(), createBlock(resolveDynamicComponent(__props.caption ? "figure" : "div"), {
				class: normalizeClass(["dads-table", _ctx.$attrs.class]),
				style: { "flex-grow": "1" },
				"data-size": __props.size,
				"data-row-stripe": __props.rowStripe ? "" : void 0,
				"data-row-hover-highlight": __props.rowHoverHighlight ? "" : void 0,
				"data-selectable": __props.selectable ? "" : void 0
			}, {
				default: withCtx(() => [__props.caption ? (openBlock(), createElementBlock("figcaption", _hoisted_2$5, toDisplayString(__props.caption), 1)) : createCommentVNode("", true), createElementVNode("table", mergeProps(unref(omit)(_ctx.$attrs, "class"), {
					class: "dads-table__table",
					"data-width": __props.width,
					"data-cell-border": border.value
				}), [renderSlot(_ctx.$slots, "default")], 16, _hoisted_3$2)]),
				_: 3
			}, 8, [
				"class",
				"data-size",
				"data-row-stripe",
				"data-row-hover-highlight",
				"data-selectable"
			]))]);
		};
	}
});
// src/TableSortHeader.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$5 = ["aria-sort"];
var _hoisted_2$4 = { class: "dads-table__sort-inner" };
var _hoisted_3$1 = { class: "dads-table__sort-label" };
var _hoisted_4 = { class: "dads-table__sort-icon" };
var _hoisted_5 = {
	class: "dads-table__sort-svg",
	width: "24",
	height: "24",
	fill: "currentcolor",
	"aria-hidden": "true"
};
var _hoisted_6 = ["d"];
// src/TableSortHeader.vue
var TableSortHeader_default = /*@__PURE__*/ defineComponent({
	__name: "TableSortHeader",
	props: { sort: {} },
	emits: ["click"],
	setup(__props) {
		const icons = {
			none: "M17 18.11L21.27 14L22 14.7L16.5 20L11 14.7L11.73 14L16 18.12V4H17V18.12ZM8 5.88L12.27 10L13 9.3L7.5 4L2 9.3L2.73 10L7 5.88V20H8V5.88Z",
			ascending: "M17 18.12L21.27 14L22 14.7L16.5 20L11 14.7L11.73 14L16 18.12V4H17V18.12ZM14 8.92L11.73 11L9 8.52V20H6V8.52L3.27 11L1 8.93L7.5 3L14 8.93Z",
			descending: "M7 5.88L2.73 10L2 9.3L7.5 4L13 9.3L12.27 10L8 5.88V20H7V5.88ZM10 15.08L12.27 13L15 15.48V4H18V15.48L20.73 13L23 15.07L16.5 21L10 15.07Z"
		};
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("th", {
				class: "dads-table__sort-header",
				scope: "col",
				"aria-sort": __props.sort
			}, [createElementVNode("div", _hoisted_2$4, [createElementVNode("div", _hoisted_3$1, [createElementVNode("button", {
				class: "dads-table__sort-button",
				type: "button",
				onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("click", $event))
			}, [renderSlot(_ctx.$slots, "default"), createElementVNode("span", _hoisted_4, [(openBlock(), createElementBlock("svg", _hoisted_5, [createElementVNode("path", { d: icons[__props.sort ?? "none"] }, null, 8, _hoisted_6)]))])])])])], 8, _hoisted_1$5);
		};
	}
});
// src/internal/TextareaCounter.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$4 = ["data-exceeded"];
var _hoisted_2$3 = {
	class: "dads-u-visually-hidden",
	"aria-live": "assertive"
};
var _hoisted_3 = {
	class: "dads-u-visually-hidden",
	"aria-live": "polite"
};
// src/internal/TextareaCounter.vue
var TextareaCounter_default = /*@__PURE__*/ defineComponent({
	__name: "TextareaCounter",
	props: {
		value: {},
		max: {},
		textarea: {}
	},
	setup(__props) {
		const count = computed(() => __props.value?.length ?? 0);
		const remaining = computed(() => __props.max - count.value);
		const polite = ref("");
		const assertive = ref("");
		watch([() => __props.textarea, remaining], ([element, rest], _, onCleanup) => {
			element?.setCustomValidity(rest < 0 ? `${-rest}文字超過しています` : "");
			onCleanup(() => element?.setCustomValidity(""));
		}, { immediate: true });
		watch(remaining, (rest, _, onCleanup) => {
			polite.value = "";
			assertive.value = "";
			const wait = rest < 0 ? 100 : Math.max(1, Math.log10(Math.max(1, rest))) * 1e3 + 100;
			const timer = setTimeout(() => {
				if (rest < 0) assertive.value = `${-rest}文字超過`;
				else polite.value = `残り${rest}文字`;
			}, wait);
			onCleanup(() => clearTimeout(timer));
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("span", {
				class: "dads-textarea__counter",
				"data-exceeded": remaining.value < 0 ? "" : void 0
			}, [
				createElementVNode("span", _hoisted_2$3, toDisplayString(assertive.value), 1),
				createElementVNode("span", _hoisted_3, toDisplayString(polite.value), 1),
				createElementVNode("span", null, toDisplayString(count.value) + " / " + toDisplayString(__props.max), 1)
			], 8, _hoisted_1$4);
		};
	}
});
// src/Textarea.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$3 = [
	"id",
	"aria-invalid",
	"aria-describedby"
];
// src/Textarea.vue
var Textarea_default = /*@__PURE__*/ defineComponent({
	inheritAttrs: false,
	__name: "Textarea",
	props: /*@__PURE__*/ mergeModels({ max: {} }, {
		"modelValue": {},
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props, { expose: __expose }) {
		const value = useModel(__props, "modelValue");
		const control = useFormControl();
		const element = useTemplateRef("element");
		__expose({ 
		/** 中のtextarea */
element });
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("span", { class: normalizeClass(["dads-textarea", _ctx.$attrs.class]) }, [withDirectives(createElementVNode("textarea", mergeProps({
				id: unref(control)?.id,
				rows: 4,
				"aria-invalid": unref(control)?.invalid || void 0
			}, unref(omit)(_ctx.$attrs, "class"), {
				ref_key: "element",
				ref: element,
				"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => value.value = $event),
				class: "dads-textarea__textarea",
				"aria-describedby": unref(joinIds)(unref(control)?.describedby, _ctx.$attrs["aria-describedby"])
			}), null, 16, _hoisted_1$3), [[vModelText, value.value]]), __props.max !== void 0 ? (openBlock(), createBlock(TextareaCounter_default, {
				key: 0,
				value: value.value,
				max: __props.max,
				textarea: element.value
			}, null, 8, [
				"value",
				"max",
				"textarea"
			])) : createCommentVNode("", true)], 2);
		};
	}
});
// src/internal/TocList.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$2 = {
	class: "dads-list",
	"data-spacing": "8"
};
var _hoisted_2$2 = ["href"];
// src/internal/TocList.vue
var TocList_default = /*@__PURE__*/ defineComponent({
	__name: "TocList",
	props: { items: {} },
	setup(__props) {
		return (_ctx, _cache) => {
			const _component_TocList = resolveComponent("TocList", true);
			return openBlock(), createElementBlock("ul", _hoisted_1$2, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.items, (item) => {
				return openBlock(), createElementBlock("li", { key: item.href }, [createElementVNode("a", {
					class: "dads-link",
					href: item.href
				}, toDisplayString(item.label), 9, _hoisted_2$2), item.children?.length ? (openBlock(), createBlock(_component_TocList, {
					key: 0,
					items: item.children
				}, null, 8, ["items"])) : createCommentVNode("", true)]);
			}), 128))]);
		};
	}
});
// src/Toc.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$1 = ["data-border", "aria-labelledby"];
var _hoisted_2$1 = ["id"];
// src/Toc.vue
var Toc_default = /*@__PURE__*/ defineComponent({
	__name: "Toc",
	props: {
		items: {},
		heading: { default: "このページの内容" },
		border: {}
	},
	setup(__props) {
		const id = useId();
		const nav = useTemplateRef("nav");
		async function mark() {
			await import("lav-css/components/toc-motion.js");
			nav.value?.dispatchEvent(new Event("scroll"));
		}
		onMounted(mark);
		watch(() => JSON.stringify(__props.items), mark, { flush: "post" });
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("nav", {
				ref_key: "nav",
				ref: nav,
				class: "dads-toc",
				"data-border": __props.border,
				"aria-labelledby": `${unref(id)}-heading`
			}, [createElementVNode("h2", {
				id: `${unref(id)}-heading`,
				class: "dads-toc__heading"
			}, toDisplayString(__props.heading), 9, _hoisted_2$1), createVNode(TocList_default, { items: __props.items }, null, 8, ["items"])], 8, _hoisted_1$1);
		};
	}
});
// src/UtilityLink.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = ["href", "target"];
var _hoisted_2 = { class: "dads-utility-link__label" };
// src/UtilityLink.vue
var UtilityLink_default = /*@__PURE__*/ defineComponent({
	__name: "UtilityLink",
	props: {
		href: {},
		target: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("a", {
				class: "dads-utility-link",
				href: __props.href,
				target: __props.target
			}, [
				renderSlot(_ctx.$slots, "icon"),
				_cache[0] || (_cache[0] = createTextVNode(toDisplayString(" ") + " ", -1)),
				createElementVNode("span", _hoisted_2, [renderSlot(_ctx.$slots, "default")]),
				_cache[1] || (_cache[1] = createTextVNode(toDisplayString(" ") + " ", -1)),
				__props.target === "_blank" ? (openBlock(), createBlock(NewTabIcon_default, {
					key: 0,
					class: "dads-utility-link__tail-icon"
				})) : createCommentVNode("", true)
			], 8, _hoisted_1);
		};
	}
});
// src/links.ts
/**
* ふつうのリンク（a要素）を押したときも、ページを読み直さずにVue Routerで移動する。
* lav-vueのコンポーネントは RouterLink ではなくa要素を出すので、アプリの始めに1回呼ぶ。
* 戻り値の関数を呼ぶと、やめる
*/
function interceptLinks(router) {
	const handleClick = (event) => {
		if (event.defaultPrevented) return;
		const link = findLeavingLink(event);
		if (!link || link.origin !== location.origin) return;
		const { pathname, search, hash } = link;
		if (hash && pathname === location.pathname && search === location.search) return;
		const { base } = router.options.history;
		if (!`${pathname}/`.startsWith(`${base}/`)) return;
		const to = (pathname.slice(base.length) || "/") + search + hash;
		if (!router.resolve(to).matched.length) return;
		event.preventDefault();
		router.push(to);
	};
	document.addEventListener("click", handleClick);
	return () => document.removeEventListener("click", handleClick);
}
export { Accordion_default as Accordion, Blockquote_default as Blockquote, Breadcrumb_default as Breadcrumb, Button_default as Button, Calendar_default as Calendar, CardExample1_default as CardExample1, CardExample2_default as CardExample2, CardExample3_default as CardExample3, CardExample4_default as CardExample4, CardExample5_default as CardExample5, CardExample6_default as CardExample6, Carousel_default as Carousel, Checkbox_default as Checkbox, ChipLabel_default as ChipLabel, ComboboxSelect_default as ComboboxSelect, DatePicker_default as DatePicker, DescriptionList_default as DescriptionList, DescriptionListItem_default as DescriptionListItem, Disclosure_default as Disclosure, Divider_default as Divider, Drawer_default as Drawer, EmergencyBanner_default as EmergencyBanner, FileUpload_default as FileUpload, FormControlLabel_default as FormControlLabel, HamburgerMenuButton_default as HamburgerMenuButton, HamburgerMenuIconButton_default as HamburgerMenuIconButton, Heading_default as Heading, HorizontalMenu_default as HorizontalMenu, HorizontalMenuItem_default as HorizontalMenuItem, Image_default as Image, InputText_default as InputText, LanguageSelector_default as LanguageSelector, Link_default as Link, List_default as List, MegaMenuBanner_default as MegaMenuBanner, MegaMenuBannerMenu_default as MegaMenuBannerMenu, MegaMenuColumn_default as MegaMenuColumn, MegaMenuTitle_default as MegaMenuTitle, MenuList_default as MenuList, MenuListBox_default as MenuListBox, MenuListBoxItem_default as MenuListBoxItem, MenuListItem_default as MenuListItem, ModalDialog_default as ModalDialog, NoticeBlock_default as NoticeBlock, NotificationBanner_default as NotificationBanner, PageNavigation_default as PageNavigation, ProgressIndicator_default as ProgressIndicator, Radio_default as Radio, ResourceList_default as ResourceList, ScrollShadow_default as ScrollShadow, SearchBox_default as SearchBox, Select_default as Select, StepNavigation_default as StepNavigation, SwitchMode_default as SwitchMode, SwitchOnOff_default as SwitchOnOff, Tab_default as Tab, Table_default as Table, TableSortHeader_default as TableSortHeader, Textarea_default as Textarea, Toc_default as Toc, UtilityLink_default as UtilityLink, interceptLinks };
