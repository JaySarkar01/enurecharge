import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

function Card({ children, className }) {
  return <div className={`bg-white shadow-md rounded-lg p-6 ${className}`}>{children}</div>;
}

function CardContent({ children }) {
  return <div className="p-2">{children}</div>;
}

export default function Pan_Banner_Activation() {
  
  const router = useRouter();

  return (
    <div className="flex justify-center items-top p-4">
      <Card className="w-full max-w-sm text-center">
        <CardContent>
          <p className="text-lg mb-4">Pay 38 rupees for activation</p>
          <Button className="w-full" onClick={() => router.push("/addwallet?amount=38")}>Next</Button>
        </CardContent>
      </Card>
    </div>
  );
}
