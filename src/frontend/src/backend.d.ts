import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type UserId = Principal;
export type Timestamp = bigint;
export interface Preferences {
    beginnerMode: boolean;
    highContrast: boolean;
    renderMode: string;
    shellMode: boolean;
}
export interface UserSubscription {
    principal: UserId;
    tier: SubscriptionTier;
    updatedAt: Timestamp;
}
export interface ProjectMetadata {
    name: string;
    lastModified: bigint;
    elementCount: bigint;
}
export interface Project {
    name: string;
    lastModified: bigint;
    state: string;
    elementCount: bigint;
}
export enum SubscriptionTier {
    pro = "pro",
    free = "free",
    business = "business"
}
export interface backendInterface {
    canCreateProject(): Promise<boolean>;
    deleteProject(name: string): Promise<void>;
    getProjectCount(): Promise<bigint>;
    getSubscriptionTier(): Promise<string>;
    listProjects(): Promise<Array<ProjectMetadata>>;
    loadPreferences(): Promise<Preferences>;
    loadProject(name: string): Promise<Project>;
    savePreferences(prefs: Preferences): Promise<void>;
    saveProject(name: string, state: string, elementCount: bigint): Promise<void>;
    setSubscriptionTier(tier: string): Promise<void>;
}
