"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SignInForm from "./components/sign-in-form";
import SignUpForm from "./components/sign-up-form";
import { Header } from "@/components/common/header";

export default function AuthenticationPage() {
  const [tab, setTab] = useState("login");

  return (
    <>
      <Header />
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 p-4">
        <Tabs
          value={tab}
          onValueChange={(value) => setTab(value as string)}
          orientation="horizontal"
          className="w-full max-w-sm flex-col"
        >
          <TabsList className="w-full">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="register">Register</TabsTrigger>
          </TabsList>

          <TabsContent value="login" className="w-full">
            <SignInForm />
          </TabsContent>

          <TabsContent value="register" className="w-full">
            <SignUpForm />
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}
