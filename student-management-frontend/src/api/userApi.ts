import api from "./axios";

export const getUsers = () =>
    api.get("/users");

export const getProfile = () =>
    api.get("/users/profile");