import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Eye, EyeOff } from 'lucide-react';

type ResetStep =
  | 'login-error'       // 1.4 Reset Password — login with wrong password
  | 'new-device-empty'  // 1.4 System detects new device (empty)
  | 'new-device-filled' // 1.4 System detects new device (filled)
  | 'forgot-empty'      // 1.5 Forgot Password (empty)
  | 'forgot-filled'     // 1.5 Forgot Password (filled)
  | 'email-sent'        // 2 Reset Password — email sent toast on login
  | 'reset-empty'       // 1.6 Reset Password form (empty)
  | 'reset-filled'      // 1.7 Reset Password form (filled)
  | 'password-updated'; // 1.8 Password updated toast on login

function SuccessCircle() {
  return (
    <div className="w-[16px] h-[16px] rounded-full bg-[#198754] flex items-center justify-center shrink-0">
      <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
        <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function NoticeCircle() {
  return (
    <div className="w-[16px] h-[16px] rounded-full bg-[#dc3545] flex items-center justify-center shrink-0">
      <span className="text-white text-[10px] font-bold">!</span>
    </div>
  );
}

export default function ResetPassword() {
  const navigate = useNavigate();
  // Start at the initial state: login with wrong password (1.4)
  const [step, setStep] = useState<ResetStep>('login-error');

  // Login form state
  const [nric, setNric] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  // New device OTP
  const [otpCode, setOtpCode] = useState('');

  // Forgot password email
  const [forgotEmail, setForgotEmail] = useState('');

  // Reset password
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Toast visibility
  const [showEmailSentToast, setShowEmailSentToast] = useState(false);
  const [showPasswordUpdatedToast, setShowPasswordUpdatedToast] = useState(false);

  const handleLoginSubmit = () => {
    // Prototype: navigate to dashboard
    setTimeout(() => navigate('/dashboard'), 500);
  };

  const handleForgotPassword = () => {
    setStep('forgot-empty');
  };

  const handleSendEmail = () => {
    setShowEmailSentToast(true);
    setStep('email-sent');
    setTimeout(() => {
      setShowEmailSentToast(false);
      setStep('reset-empty');
    }, 3000);
  };

  const handleVerifyOtp = () => {
    setTimeout(() => navigate('/dashboard'), 500);
  };

  const handleConfirmReset = () => {
    setShowPasswordUpdatedToast(true);
    setStep('password-updated');
    setTimeout(() => {
      setShowPasswordUpdatedToast(false);
    }, 3000);
  };

  // Shared login form (used in login-error, email-sent, password-updated)
  const LoginForm = ({ logoSrc, showError, showToast, toastMsg }: {
    logoSrc: string;
    showError?: boolean;
    showToast?: boolean;
    toastMsg?: string;
  }) => (
    <div className="min-h-screen w-full flex flex-col font-[Noto_Sans] relative">
      {showToast && (
        <div className="absolute top-[24px] left-1/2 -translate-x-1/2 z-50 flex items-center gap-[8px] bg-[#d8ffe2] rounded-[8px] px-[16px] py-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]">
          <SuccessCircle />
          <span className="text-[14px] leading-[21px] text-[#212121]">{toastMsg}</span>
        </div>
      )}
      <div className="flex-1 flex flex-col md:flex-row">
        <div className="flex-1 flex flex-col items-center justify-center bg-[#ffffff] bg-gradient-to-b from-[#005eb8]/[0.07] to-[#5c55eb]/[0.07] p-[24px] md:p-[48px]">
          <div className="w-full max-w-[420px] bg-white/70 rounded-[24px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] py-[32px] px-[24px] flex flex-col gap-[32px]">
            <div className="flex flex-col items-center gap-[12px]">
              <img src={logoSrc} alt="UOI Logo" className="w-[100px] h-[50px] object-contain" />
              <p className="text-[32px] font-bold leading-[38.4px] text-[#212121] text-center">Welcome to UOI Customer Portal</p>
              <p className="text-[16px] leading-[24px] text-[#212121] text-center">Manage all your policies in one portal.</p>
            </div>
            <div className="flex flex-col gap-[16px] w-full">
              <div className="flex flex-col gap-[12px]">
                <label className="text-[14px] leading-[21px] text-[#212121]">NRIC/FIN</label>
                <input
                  type="text"
                  value={nric}
                  onChange={(e) => setNric(e.target.value)}
                  className="w-full h-[48px] bg-[#ffffff] border border-[#000000] rounded-[8px] px-[16px] py-[12px] text-[16px] leading-[24px] text-[#212121] outline-none focus:border-[#005eb8]"
                />
              </div>
              <div className="flex flex-col gap-[8px]">
                <div className="flex flex-col gap-[12px]">
                  <label className="text-[14px] leading-[21px] text-[#212121]">Password</label>
                  <div className={`w-full h-[48px] bg-[#ffffff] border rounded-[8px] px-[16px] flex items-center justify-between ${showError ? 'border-[#dc3545]' : 'border-[#000000]'}`}>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="flex-1 text-[16px] leading-[24px] text-[#212121] outline-none bg-transparent"
                    />
                    <button onClick={() => setShowPassword(!showPassword)} className="cursor-pointer ml-[8px]">
                      {showPassword ? <EyeOff className="w-[24px] h-[24px]" /> : <Eye className="w-[24px] h-[24px]" />}
                    </button>
                  </div>
                </div>
                {showError && (
                  <div className="flex items-center gap-[8px]">
                    <NoticeCircle />
                    <span className="text-[12px] leading-[16.8px] text-[#dc3545]">Wrong password</span>
                  </div>
                )}
              </div>
              <button
                onClick={handleForgotPassword}
                className="text-[14px] leading-[21px] text-[#6e6e6e] underline cursor-pointer text-left w-fit"
              >
                Forgot password?
              </button>
            </div>
            <button
              onClick={handleLoginSubmit}
              className="w-full h-[52px] bg-[#005eb8] rounded-[8px] flex items-center justify-center cursor-pointer hover:opacity-90"
            >
              <span className="text-[16px] font-medium leading-[24px] text-[#ffffff]">Login</span>
            </button>
          </div>
          <div className="flex flex-col gap-[12px] w-full max-w-[420px] mt-[24px]">
            <p className="text-[14px] leading-[21px] text-[#6e6e6e] text-center">
              Don't have an account? <span className="text-[#005eb8] cursor-pointer underline" onClick={() => navigate('/create-account')}>Create an account</span>
            </p>
            <p className="text-[14px] leading-[21px] text-[#6e6e6e] text-center">
              If you're experiencing login issues, please contact us at <span className="text-[#005eb8] cursor-pointer">help@uoi.com.sg.</span>
            </p>
          </div>
        </div>
        <div className="hidden md:block md:flex-1 relative">
          <img src="https://s3-alpha-sig.figma.com/img/aab6/0921/4d0afc4bf990cf584c0c3c3e94ab342d?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=evV6xk8x8mXwhl5DIkzHg2YvXWJLdjUEE4QzPiw6skwI8IIpjBvimdVwPWI3lvrYlZLeVrGLuFRhJSyQ4GLkoIysQRqfpOJ8dmtuYTF0s9CS2fmpshgKg~eT~~cvuqARWBTTgJbpm4EKFFQe~kRYW2YGiRqEXepHLEst6q0xBDgHIiQabxEZE9VchjDafhutP34bXOqxyem451w8M82FG1pcJ~uI8MojTj-DkPpVSG9U6c-dXDkuPq2ZLzeGBzySFlIhRmWkDUzHDYlXHEUa6ro4WFSx71OMT6F2uglnWSRUKZQXRbtGsylqIereApngRcCLus72riI1Hx4ANuxYcA__" alt="Travel" className="absolute inset-0 w-full h-full object-cover" />
        </div>
      </div>
      <footer className="w-full h-[53px] bg-[#005eb8] flex items-center justify-between px-[24px] shrink-0">
        <span className="text-[14px] leading-[21px] text-[#ffffff]">Copyright © 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.</span>
        <span className="text-[14px] leading-[21px] text-[#ffffff] text-right">All Rights Reserved.</span>
      </footer>
    </div>
  );

  if (step === 'login-error') {
    return <LoginForm logoSrc="https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__" showError={true} />;
  }

  if (step === 'email-sent') {
    return <LoginForm logoSrc="https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__" showToast={true} toastMsg="Password reset email sent." />;
  }

  if (step === 'password-updated') {
    return <LoginForm logoSrc="https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__" showToast={true} toastMsg="Password updated successfully." />;
  }

  if (step === 'new-device-empty' || step === 'new-device-filled') {
    return (
      <div className="min-h-screen w-full flex flex-col font-[Noto_Sans]">
        <div className="flex-1 flex flex-col md:flex-row">
          <div className="flex-1 flex flex-col items-center justify-center bg-[#ffffff] bg-gradient-to-b from-[#005eb8]/[0.07] to-[#5c55eb]/[0.07] p-[24px] md:p-[48px]">
            <div className="w-full max-w-[420px] bg-white/70 rounded-[24px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] py-[32px] px-[24px] flex flex-col gap-[32px]">
              <div className="flex flex-col items-center gap-[12px]">
                <img src="https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__" alt="UOI Logo" className="w-[100px] h-[50px] object-contain" />
                <p className="text-[32px] font-bold leading-[38.4px] text-[#212121] text-center">Logging in on a new device?</p>
                <p className="text-[16px] leading-[24px] text-[#212121] text-center">{"We've sent a one-time password (OTP) to\nch****@gmail.com"}</p>
              </div>
              <div className="flex flex-col gap-[16px] w-full">
                <div className="flex flex-col gap-[12px]">
                  <label className="text-[14px] leading-[21px] text-[#212121]">Enter Code</label>
                  <input
                    type="text"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    className="w-full h-[48px] bg-[#ffffff] border border-[#000000] rounded-[8px] px-[16px] py-[12px] text-[16px] leading-[24px] text-[#212121] outline-none focus:border-[#005eb8]"
                  />
                </div>
                <p className="text-[14px] leading-[21px] text-[#6e6e6e]">
                  Didn't receive a code? <span className="text-[#0d6efd] cursor-pointer underline">Resend</span>
                </p>
              </div>
              <button
                onClick={handleVerifyOtp}
                className="w-full h-[52px] bg-[#005eb8] rounded-[8px] flex items-center justify-center cursor-pointer hover:opacity-90"
              >
                <span className="text-[16px] font-medium leading-[24px] text-[#ffffff]">Verify</span>
              </button>
            </div>
            <div className="flex flex-col gap-[12px] w-full max-w-[420px] mt-[24px]">
              <p className="text-[14px] leading-[21px] text-[#6e6e6e] text-center">
                Don't have an account? <span className="text-[#005eb8] cursor-pointer underline" onClick={() => navigate('/create-account')}>Create an account</span>
              </p>
              <p className="text-[14px] leading-[21px] text-[#6e6e6e] text-center">
                If you're experiencing login issues, please contact us at <span className="text-[#005eb8] cursor-pointer">help@uoi.com.sg.</span>
              </p>
            </div>
          </div>
          <div className="hidden md:block md:flex-1 relative">
            <img src="https://s3-alpha-sig.figma.com/img/aab6/0921/4d0afc4bf990cf584c0c3c3e94ab342d?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=evV6xk8x8mXwhl5DIkzHg2YvXWJLdjUEE4QzPiw6skwI8IIpjBvimdVwPWI3lvrYlZLeVrGLuFRhJSyQ4GLkoIysQRqfpOJ8dmtuYTF0s9CS2fmpshgKg~eT~~cvuqARWBTTgJbpm4EKFFQe~kRYW2YGiRqEXepHLEst6q0xBDgHIiQabxEZE9VchjDafhutP34bXOqxyem451w8M82FG1pcJ~uI8MojTj-DkPpVSG9U6c-dXDkuPq2ZLzeGBzySFlIhRmWkDUzHDYlXHEUa6ro4WFSx71OMT6F2uglnWSRUKZQXRbtGsylqIereApngRcCLus72riI1Hx4ANuxYcA__" alt="Travel" className="absolute inset-0 w-full h-full object-cover" />
          </div>
        </div>
        <footer className="w-full h-[53px] bg-[#005eb8] flex items-center justify-between px-[24px] shrink-0">
          <span className="text-[14px] leading-[21px] text-[#ffffff]">Copyright © 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.</span>
          <span className="text-[14px] leading-[21px] text-[#ffffff] text-right">All Rights Reserved.</span>
        </footer>
      </div>
    );
  }

  if (step === 'forgot-empty' || step === 'forgot-filled') {
    return (
      <div className="min-h-screen w-full flex flex-col font-[Noto_Sans]">
        <div className="flex-1 flex flex-col md:flex-row">
          <div className="flex-1 flex flex-col items-center justify-center bg-[#ffffff] bg-gradient-to-b from-[#005eb8]/[0.07] to-[#5c55eb]/[0.07] p-[24px] md:p-[48px]">
            <div className="w-full max-w-[420px] bg-white/70 rounded-[24px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] py-[32px] px-[24px] flex flex-col gap-[32px]">
              <button
                onClick={() => setStep('login-error')}
                className="flex items-center gap-[4px] text-[#6e6e6e] cursor-pointer hover:opacity-80 w-fit"
              >
                <ChevronLeft className="w-[20px] h-[20px]" />
                <span className="text-[14px] leading-[21px]">Back</span>
              </button>
              <div className="flex flex-col items-center gap-[12px]">
                <img src="https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__" alt="UOI Logo" className="w-[100px] h-[50px] object-contain" />
                <p className="text-[32px] font-bold leading-[38.4px] text-[#212121] text-center">Forgot Password</p>
                <p className="text-[16px] leading-[24px] text-[#212121] text-center">Enter your account's email address and we'll send you an email to reset password</p>
              </div>
              <div className="flex flex-col gap-[12px] w-full">
                <label className="text-[14px] leading-[21px] text-[#212121]">Email</label>
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  className="w-full h-[48px] bg-[#ffffff] border border-[#000000] rounded-[8px] px-[16px] py-[12px] text-[16px] leading-[24px] text-[#212121] outline-none focus:border-[#005eb8]"
                />
              </div>
              <button
                onClick={handleSendEmail}
                className="w-full h-[52px] bg-[#005eb8] rounded-[8px] flex items-center justify-center cursor-pointer hover:opacity-90"
              >
                <span className="text-[16px] font-medium leading-[24px] text-[#ffffff]">Send Email</span>
              </button>
            </div>
            <div className="flex flex-col gap-[12px] w-full max-w-[420px] mt-[24px]">
              <p className="text-[14px] leading-[21px] text-[#6e6e6e] text-center">
                Don't have an account? <span className="text-[#005eb8] cursor-pointer underline" onClick={() => navigate('/create-account')}>Create an account</span>
              </p>
              <p className="text-[14px] leading-[21px] text-[#6e6e6e] text-center">
                If you're experiencing login issues, please contact us at <span className="text-[#005eb8] cursor-pointer">help@uoi.com.sg.</span>
              </p>
            </div>
          </div>
          <div className="hidden md:block md:flex-1 relative">
            <img src="https://s3-alpha-sig.figma.com/img/aab6/0921/4d0afc4bf990cf584c0c3c3e94ab342d?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=evV6xk8x8mXwhl5DIkzHg2YvXWJLdjUEE4QzPiw6skwI8IIpjBvimdVwPWI3lvrYlZLeVrGLuFRhJSyQ4GLkoIysQRqfpOJ8dmtuYTF0s9CS2fmpshgKg~eT~~cvuqARWBTTgJbpm4EKFFQe~kRYW2YGiRqEXepHLEst6q0xBDgHIiQabxEZE9VchjDafhutP34bXOqxyem451w8M82FG1pcJ~uI8MojTj-DkPpVSG9U6c-dXDkuPq2ZLzeGBzySFlIhRmWkDUzHDYlXHEUa6ro4WFSx71OMT6F2uglnWSRUKZQXRbtGsylqIereApngRcCLus72riI1Hx4ANuxYcA__" alt="Travel" className="absolute inset-0 w-full h-full object-cover" />
          </div>
        </div>
        <footer className="w-full h-[53px] bg-[#005eb8] flex items-center justify-between px-[24px] shrink-0">
          <span className="text-[14px] leading-[21px] text-[#ffffff]">Copyright © 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.</span>
          <span className="text-[14px] leading-[21px] text-[#ffffff] text-right">All Rights Reserved.</span>
        </footer>
      </div>
    );
  }

  if (step === 'reset-empty' || step === 'reset-filled') {
    return (
      <div className="min-h-screen w-full flex flex-col font-[Noto_Sans]">
        <div className="flex-1 flex flex-col md:flex-row">
          <div className="flex-1 flex flex-col items-center justify-center bg-[#ffffff] bg-gradient-to-b from-[#005eb8]/[0.07] to-[#5c55eb]/[0.07] p-[24px] md:p-[48px]">
            <div className="w-full max-w-[420px] bg-white/70 rounded-[24px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] py-[32px] px-[24px] flex flex-col gap-[32px]">
              <button
                onClick={() => navigate('/login')}
                className="flex items-center gap-[4px] text-[#6e6e6e] cursor-pointer hover:opacity-80 w-fit"
              >
                <ChevronLeft className="w-[20px] h-[20px]" />
                <span className="text-[14px] leading-[21px]">Back to Login</span>
              </button>
              <div className="flex flex-col items-center gap-[12px]">
                <img src="https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__" alt="UOI Logo" className="w-[100px] h-[50px] object-contain" />
                <p className="text-[32px] font-bold leading-[38.4px] text-[#212121] text-center">Reset Password</p>
                <p className="text-[16px] leading-[24px] text-[#212121] text-center">Check that information you provide is accurate before proceeding.</p>
              </div>
              <div className="flex flex-col gap-[16px] w-full">
                <div className="flex flex-col gap-[12px]">
                  <label className="text-[14px] leading-[21px] text-[#212121]">Password</label>
                  <div className="w-full h-[48px] bg-[#ffffff] border border-[#000000] rounded-[8px] px-[16px] flex items-center justify-between">
                    <input
                      type={showNewPassword ? 'text' : 'password'}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="flex-1 text-[16px] leading-[24px] text-[#212121] outline-none bg-transparent"
                    />
                    <button onClick={() => setShowNewPassword(!showNewPassword)} className="cursor-pointer ml-[8px]">
                      {showNewPassword ? <EyeOff className="w-[24px] h-[24px]" /> : <Eye className="w-[24px] h-[24px]" />}
                    </button>
                  </div>
                </div>
                <div className="flex flex-col gap-[12px]">
                  <label className="text-[14px] leading-[21px] text-[#212121]">Confirm Password</label>
                  <div className="w-full h-[48px] bg-[#ffffff] border border-[#000000] rounded-[8px] px-[16px] flex items-center justify-between">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="flex-1 text-[16px] leading-[24px] text-[#212121] outline-none bg-transparent"
                    />
                    <button onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="cursor-pointer ml-[8px]">
                      {showConfirmPassword ? <EyeOff className="w-[24px] h-[24px]" /> : <Eye className="w-[24px] h-[24px]" />}
                    </button>
                  </div>
                </div>
              </div>
              <button
                onClick={handleConfirmReset}
                className="w-full h-[52px] bg-[#005eb8] rounded-[8px] flex items-center justify-center cursor-pointer hover:opacity-90"
              >
                <span className="text-[16px] font-medium leading-[24px] text-[#ffffff]">Confirm</span>
              </button>
            </div>
            <div className="flex flex-col gap-[12px] w-full max-w-[420px] mt-[24px]">
              <p className="text-[14px] leading-[21px] text-[#6e6e6e] text-center">
                Don't have an account? <span className="text-[#005eb8] cursor-pointer underline" onClick={() => navigate('/create-account')}>Create an account</span>
              </p>
              <p className="text-[14px] leading-[21px] text-[#6e6e6e] text-center">
                If you're experiencing login issues, please contact us at <span className="text-[#005eb8] cursor-pointer">help@uoi.com.sg.</span>
              </p>
            </div>
          </div>
          <div className="hidden md:block md:flex-1 relative">
            <img src="https://s3-alpha-sig.figma.com/img/aab6/0921/4d0afc4bf990cf584c0c3c3e94ab342d?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=evV6xk8x8mXwhl5DIkzHg2YvXWJLdjUEE4QzPiw6skwI8IIpjBvimdVwPWI3lvrYlZLeVrGLuFRhJSyQ4GLkoIysQRqfpOJ8dmtuYTF0s9CS2fmpshgKg~eT~~cvuqARWBTTgJbpm4EKFFQe~kRYW2YGiRqEXepHLEst6q0xBDgHIiQabxEZE9VchjDafhutP34bXOqxyem451w8M82FG1pcJ~uI8MojTj-DkPpVSG9U6c-dXDkuPq2ZLzeGBzySFlIhRmWkDUzHDYlXHEUa6ro4WFSx71OMT6F2uglnWSRUKZQXRbtGsylqIereApngRcCLus72riI1Hx4ANuxYcA__" alt="Travel" className="absolute inset-0 w-full h-full object-cover" />
          </div>
        </div>
        <footer className="w-full h-[53px] bg-[#005eb8] flex items-center justify-between px-[24px] shrink-0">
          <span className="text-[14px] leading-[21px] text-[#ffffff]">Copyright © 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.</span>
          <span className="text-[14px] leading-[21px] text-[#ffffff] text-right">All Rights Reserved.</span>
        </footer>
      </div>
    );
  }

  return null;
}