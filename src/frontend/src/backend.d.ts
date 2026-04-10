import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type ProfileId = bigint;
export interface Profile {
    id: ProfileId;
    age: bigint;
    bio: string;
    name: string;
    photoUrl: string;
    gender: string;
    religion: string;
    location: string;
}
export interface backendInterface {
    filterProfiles(gender: string | null, minAge: bigint | null, maxAge: bigint | null, religion: string | null, location: string | null): Promise<Array<Profile>>;
    getProfile(id: ProfileId): Promise<Profile | null>;
    getProfiles(): Promise<Array<Profile>>;
}
