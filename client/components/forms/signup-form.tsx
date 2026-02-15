"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { actions } from "@/actions"
import { useActionState } from "react"
import { FormState } from "@/validations/auth"
import { InputError } from "../ui/input-error"
import { Alert, AlertDescription, AlertTitle } from "../ui/alert"

const INITIAL_STATE: FormState = {
  data:{
    username: "",
    email: "",
    password: "",
  },
  success: false,
  message: "",
  strapiErrors: null,
  zodErrors: null,
}

export function SignupForm() {
  const [state, formAction, isPending] = useActionState(actions.auth.registerUserAction, INITIAL_STATE)

  return (
    <Card className="mx-auto max-w-lg w-full">
      <CardHeader>
        <CardTitle className="text-xl">Sign Up</CardTitle>
        <CardDescription>
          Enter your information to create an account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction}>
          <div className="grid gap-4">
            {
              state.strapiErrors && (
                <Alert variant="destructive">
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>
                    {state.strapiErrors.message}
                  </AlertDescription>
                </Alert>
              )
            }
            {
              state.success && (
                <Alert variant="success">
                  <AlertTitle>Success</AlertTitle>
                  <AlertDescription>
                    {state.message}
                  </AlertDescription>
                </Alert>
              )
            }
            <div className="grid gap-2">
              <Label htmlFor="username">Username</Label>
              <Input 
                id="username" 
                name="username" 
                placeholder="johndoe" 
                required 
                defaultValue={state.data?.username ?? ''}
              />
              <InputError error={state.zodErrors?.username} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="m@example.com"
                required
                defaultValue={state.data?.email ?? ''}
              />
              <InputError error={state.zodErrors?.email} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" required />
              <InputError error={state.zodErrors?.password} />
            </div>
              <Button type="submit" className="w-full" >
               {isPending ? "Signing up..." : "Sign Up"}
              </Button>
          </div>
        </form>
        <div className="mt-4 text-center text-sm">
          Already have an account?{" "}
          <Link href="/signin" className="underline">
            Sign in
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}

