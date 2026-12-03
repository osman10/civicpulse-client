import SignupForm from "@/app/components/SignupForm";


const page = () => {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#f5f5f5] py-12 px-4 sm:px-6 lg:px-8">
            <SignupForm />
        </div>
    );
};

export default page;