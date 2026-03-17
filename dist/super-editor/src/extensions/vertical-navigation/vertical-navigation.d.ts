import { Extension } from '../../core/Extension';
import { PluginKey } from '../../../../../node_modules/.pnpm/prosemirror-state@1.4.4/node_modules/prosemirror-state/dist/index.js';
export declare const VerticalNavigationPluginKey: PluginKey<any>;
/**
 * Enables vertical caret navigation in presentation mode by preserving a goal X
 * column and translating Up/Down arrow presses into layout-engine hit tests.
 * This keeps the caret aligned across wrapped lines, fragments, and pages while
 * respecting selection extension and avoiding non-text selections.
 */
export declare const VerticalNavigation: Extension<Record<string, never>, Record<string, never>>;
//# sourceMappingURL=vertical-navigation.d.ts.map