import LoginForm from "@/components/modules/auth/LoginForm";
import Image from "next/image";

export default function LoginPage() {
  return (
    <div className='grid min-h-svh lg:grid-cols-2'>
      <div className='flex flex-col  gap-4 p-6 md:p-10'>
        <div className='bg-muted relative mx-auto size-10 shadow-accent-foreground '>
          <Image
            height={100}
            width={150}
            src='/logo.png'
            alt='Image'
            className='h-full w-full object-cover'
          />
        </div>
        <div className='flex flex-1 items-center justify-center'>
          <div className='w-full max-w-xs'>
            <LoginForm />
          </div>
        </div>
      </div>
      <div className='bg-muted relative hidden lg:block'>
        <Image
          height={700}
          width={1250}
          src='/me.jpg'
          alt='Image'
          className='absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale'
        />
      </div>
    </div>
  );
}
