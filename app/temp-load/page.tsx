import SignatureAnimation from "@/components/loading/SignatureAnimation";



export default function SignatureTest() {
  return (
    <main className="min-h-screen bg-[#11120f] flex items-center justify-center">
      <SignatureAnimation
        autoplay
        showReplay={false}
      />
    </main>
  );
}
