/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the Pedigree Admin Cluster package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/pedigree-admin`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/pedigree-admin',
  version: '0.1.0-alpha.1',
  moduleId: 'admin',
  kind: 'route-cluster',
  title: 'Pedigree Admin Cluster',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
  "@domain/models",
  "@domain/imageOptimizationSpec",
  "@domain/inputSanitization",
  "@domain/syncAndExports",
  "@utils/es2018Shims",
  "@utils/lazyRoute",
  "@utils/timingConstants",
  "@utils/useAccessibleDialog",
  "@utils/useAsyncSubmitLock",
  "@utils/webFileActions",
  "DialogShell",
  "FactoryResetPanel",
  "HumanAttentionRegisterPage",
  "LostAndFoundPage",
  "MarkdownLite",
  "RunPage",
  "SimulateErrorsPage",
  "TeamworkViewerPage",
  "virtual:prompts-prose"
]),
  sourceFileCount: 32,
  sourceFiles: Object.freeze([
  "src/components/AdminScreen.tsx",
  "src/components/AdminInstallerBuildsPage.tsx",
  "src/components/AdminQuickAddPanel.tsx",
  "src/components/AdminWorkflowsScreen.tsx",
  "src/components/PromptsDirectoryScreen.tsx",
  "src/components/SuggestionsBacklogScreen.tsx",
  "src/components/StorageStressPage.tsx",
  "src/components/storageStress/ClearedPanel.tsx",
  "src/components/storageStress/ConfirmPress.tsx",
  "src/components/storageStress/EdgeReportPanel.tsx",
  "src/components/storageStress/FailurePanel.tsx",
  "src/components/storageStress/FinishedReportPanel.tsx",
  "src/components/storageStress/LastNumbersPanel.tsx",
  "src/components/storageStress/LastRunPanel.tsx",
  "src/components/storageStress/OutsideToolsPanel.tsx",
  "src/components/storageStress/ProgressPanel.tsx",
  "src/components/storageStress/RemoveSetPanel.tsx",
  "src/components/storageStress/StorageStressHeader.tsx",
  "src/components/storageStress/WorkspacePanel.tsx",
  "src/components/storageStress/WriteSetPanel.tsx",
  "src/components/storageStress/classNames.ts",
  "src/components/storageStress/format.ts",
  "src/components/storageStress/lastRunRecord.ts",
  "src/components/storageStress/outsideTools.ts",
  "src/components/storageStress/stressRows.ts",
  "src/components/storageStress/types.ts",
  "src/components/storageStress/useStorageStressRun.ts",
  "src/domain/adminPluginTypes.ts",
  "src/domain/adminQuickAdd.ts",
  "src/domain/promptsCatalog.ts",
  "src/domain/storageStress.ts",
  "src/domain/suggestionsBacklog.ts"
]),
});
