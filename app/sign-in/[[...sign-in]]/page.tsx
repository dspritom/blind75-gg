import { SignIn, ClerkLoaded, ClerkLoading } from '@clerk/nextjs';

export default function SignInPage() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-950">
            <ClerkLoading>
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-white border-t-transparent" />
            </ClerkLoading>
            <ClerkLoaded>
                <SignIn
                    appearance={{
                        elements: {
                            rootBox: 'mx-auto',
                            card: 'bg-zinc-900 border border-zinc-800 shadow-2xl',
                            headerTitle: 'text-white text-2xl font-bold',
                            headerSubtitle: 'text-zinc-300',
                            socialButtonsBlockButton: 'bg-white text-black border-0 hover:bg-zinc-200 font-medium',
                            socialButtonsBlockButtonText: 'text-black font-medium',
                            dividerLine: 'bg-zinc-700',
                            dividerText: 'text-zinc-400',
                            formFieldLabel: 'text-zinc-300 font-medium',
                            formFieldInput: 'bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500 focus:border-zinc-600',
                            footerActionLink: 'text-white hover:text-zinc-300 font-medium',
                            formButtonPrimary: 'bg-white text-black hover:bg-zinc-200 font-medium',
                            footerActionText: 'text-zinc-400',
                            identityPreviewText: 'text-white',
                            identityPreviewEditButton: 'text-zinc-300 hover:text-white',
                            formFieldInputShowPasswordButton: 'text-zinc-400 hover:text-zinc-300',
                            formFieldAction: 'text-zinc-300 hover:text-white',
                            otpCodeFieldInput: 'bg-zinc-800 border-zinc-700 text-white',
                            formResendCodeLink: 'text-zinc-300 hover:text-white',
                            alertText: 'text-zinc-300',
                        },
                    }}
                />
            </ClerkLoaded>
        </div>
    );
}
