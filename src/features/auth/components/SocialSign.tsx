import  {FacebookIcon} from "lucide-react"
import Image  from "next/image"
import GoogleIcon from "../../../../public/Icons/logo-google-svgrepo-com.svg"
export const SocialSign=()=>{
    const Google=GoogleIcon
    return(
          <div className="mt-6 flex justify-center gap-4">
            <button
              aria-label="Continue with Google"
              className="flex items-center justify-center gap-2 border border-gray-300 rounded-md px-4 py-2 hover:bg-gray-200 transition"
            >
              <Image src={Google} alt="Google logo"  className="w-5 h-5"/>              
            </button>

            <button
              aria-label="Continue with Facebook"
              className="flex items-center justify-center gap-2 border border-gray-300 rounded-md px-4 py-2 bg-slate-50 hover:bg-gray-200 transition"
            >
              <FacebookIcon
                className="w-5 h-5"
              />
            </button>
          </div>
    )
}