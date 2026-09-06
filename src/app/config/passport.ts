/* eslint-disable @typescript-eslint/no-explicit-any */
import bcryptjs from "bcryptjs";
import passport from "passport";
import { Strategy as GoogleStrategy, Profile, VerifyCallback } from "passport-google-oauth20";
import { Strategy as LocalStrategy } from "passport-local";
import { IsActive, Role } from "../modules/user/user.interface";
import { User } from "../modules/user/user.model";
import { envVarse } from "./env";

// 1. Local Strategy (Email & Password Authentication)
passport.use(
  new LocalStrategy(
    {
      usernameField: "email",
      passwordField: "password",
    },
    async (email: string, password: string, done) => {
      try {
        const isUserExist = await User.findOne({ email }).select("+password");

        // ১. ইউজার না থাকলে
        if (!isUserExist) {
          return done(null, false, { message: "User does not exist" });
        }

        // ২. অ্যাকাউন্ট স্ট্যাটাস চেক (BLOCKED / INACTIVE)
        if (
          isUserExist.isActive === IsActive.BLOCKED ||
          isUserExist.isActive === IsActive.INACTIVE
        ) {
          return done(null, false, {
            message: `User account is ${isUserExist.isActive.toLowerCase()}`,
          });
        }

        // ৩. অ্যাকাউন্ট ডিলিট করা আছে কিনা
        if (isUserExist.isDeleted) {
          return done(null, false, { message: "User account is deleted" });
        }

        // ৪. শুধু গুগল দিয়ে রেজিস্টার করা থাকলে এবং পাসওয়ার্ড সেট না থাকলে
        const isGoogleAuthenticated = isUserExist.auths?.some(
          (providerObjects) => providerObjects.provider === "google"
        );

        if (isGoogleAuthenticated && !isUserExist.password) {
          return done(null, false, {
            message: "You authenticated via Google. Please log in with Google.",
          });
        }

        // ৫. পাসওয়ার্ড ম্যাচ করা
        const isPasswordMatched = await bcryptjs.compare(
          password,
          isUserExist.password as string
        );

        if (!isPasswordMatched) {
          return done(null, false, { message: "Password does not match" });
        }

        return done(null, isUserExist);
      } catch (error) {
        console.log("Passport Local Strategy Error:", error);
        return done(error);
      }
    }
  )
);

// 2. Google OAuth 2.0 Strategy
passport.use(
  new GoogleStrategy(
    {
      clientID: envVarse.GOOGLE_CLIENT_ID,
      clientSecret: envVarse.GOOGLE_CLIENT_SECRET,
      callbackURL: envVarse.GOOGLE_CALL_BACK_URL,
    },
    async (
      accessToken: string,
      refreshToken: string,
      profile: Profile,
      done: VerifyCallback
    ) => {
      try {
        const email = profile.emails?.[0].value;

        if (!email) {
          return done(null, false, { message: "No email found from Google profile" });
        }

        let isUserExist = await User.findOne({ email });

        if (isUserExist) {
          // ইউজার যদি ইনঅ্যাক্টিভ বা ব্লকড থাকে
          if (
            isUserExist.isActive === IsActive.BLOCKED ||
            isUserExist.isActive === IsActive.INACTIVE
          ) {
            return done(null, false, {
              message: `User account is ${isUserExist.isActive.toLowerCase()}`,
            });
          }

          // ইউজার যদি ডিলিটেড থাকে
          if (isUserExist.isDeleted) {
            return done(null, false, { message: "User account is deleted" });
          }

          // যদি ইউজার আগে ইমেইল দিয়ে রেজিস্টার করে থাকে, তবে গুগল Auth Provider যোগ করা
          const hasGoogleAuth = isUserExist.auths?.some(
            (auth) => auth.provider === "google"
          );

          if (!hasGoogleAuth) {
            isUserExist.auths.push({
              provider: "google",
              providerId: profile.id,
            });
            await isUserExist.save();
          }
        } else {
          // নতুন ইউজার তৈরি
          isUserExist = await User.create({
            email,
            name: profile.displayName,
            picture: profile.photos?.[0]?.value || null,
            role: Role.USER,
            isVerified: true,
            auths: [
              {
                provider: "google",
                providerId: profile.id,
              },
            ],
          });
        }

        return done(null, isUserExist);
      } catch (error) {
        console.log("Passport Google Strategy Error:", error);
        return done(error);
      }
    }
  )
);

// 3. Serialization & Deserialization (JWT-based Auth-এর ক্ষেত্রে Session না থাকলেও সেইফটি মেইনটেইন করে)
passport.serializeUser((user: any, done: (err: any, id?: unknown) => void) => {
  done(null, user._id);
});

passport.deserializeUser(async (id: string, done: any) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (error) {
    console.log("Passport Deserialize Error:", error);
    done(error);
  }
});

export default passport;