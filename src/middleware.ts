import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const ProtcetedRoutes = createRouteMatcher([
    // "/",
    "/previous",
    "/upcoming",
    "/recording",
    "/personal-room",
    // "/meeting(.*)",

]);

export default clerkMiddleware((auth, req) => {
    if (ProtcetedRoutes(req)) {
        auth().protect();
    }
});

export const config = {
    matcher: ["/((?!.+.[w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
};