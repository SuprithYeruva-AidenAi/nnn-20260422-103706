import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, ChevronLeft, Eye, EyeOff } from 'lucide-react';

type Step = 'step1' | 'step1-otp' | 'step2';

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

export default function CreateAccount() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('step1');
  const [nric, setNric] = useState('');
  const [dob, setDob] = useState('');
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpError, setOtpError] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [showOtpSentToast, setShowOtpSentToast] = useState(false);

  // Step 2 (set password)
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');

  const validateEmail = (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

  const checkPasswordReqs = (p: string) => ({
    length: p.length >= 8,
    upperLower: /[a-z]/.test(p) && /[A-Z]/.test(p),
    numberSymbol: /[0-9!@#$%^&*]/.test(p),
  });

  const handleGetOtp = () => {
    if (!validateEmail(email)) {
      setEmailError('Invalid email address');
      return;
    }
    setEmailError('');
    setOtpSent(true);
    setShowOtpSentToast(true);
    setTimeout(() => setShowOtpSentToast(false), 3000);
  };

  const handleNextStep1 = () => {
    if (!validateEmail(email)) {
      setEmailError('Invalid email address');
      return;
    }
    setEmailError('');
    if (otpSent) {
      // go to step 2
      setStep('step2');
    } else {
      handleGetOtp();
      setStep('step1-otp');
    }
  };

  const handleNextOtp = () => {
    // Prototype: accept any OTP
    setOtpError('');
    setStep('step2');
  };

  const handleCreateAccount = () => {
    const reqs = checkPasswordReqs(password);
    if (!reqs.length || !reqs.upperLower || !reqs.numberSymbol) {
      setPasswordError('Password must be at least 8 characters and include letters and numbers.');
      return;
    }
    setPasswordError('');
    if (password !== confirmPassword) {
      setConfirmPasswordError('Password do not match, try again.');
      return;
    }
    setConfirmPasswordError('');
    setTimeout(() => navigate('/login'), 500);
  };

  const reqs = checkPasswordReqs(password);
  const allReqsMet = reqs.length && reqs.upperLower && reqs.numberSymbol;

  return (
    <div className="min-h-screen w-full flex flex-col font-[Noto_Sans] relative">
      {/* OTP sent toast */}
      {showOtpSentToast && (
        <div className="absolute top-[24px] left-1/2 -translate-x-1/2 z-50 flex items-center gap-[8px] bg-[#d8ffe2] rounded-[8px] px-[16px] py-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]">
          <SuccessCircle />
          <span className="text-[14px] leading-[21px] text-[#212121]">OTP sent to email address.</span>
        </div>
      )}

      <div className="flex-1 flex flex-col md:flex-row">
        {/* Left: form */}
        <div className="flex-1 flex flex-col items-center justify-center bg-[#ffffff] bg-gradient-to-b from-[#005eb8]/[0.07] to-[#5c55eb]/[0.07] p-[24px] md:p-[48px]">

          {/* STEP 1 */}
          {(step === 'step1' || step === 'step1-otp') && (
            <>
              <div className="w-full max-w-[420px] bg-white/70 rounded-[24px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] py-[32px] px-[24px] flex flex-col gap-[32px]">
                {/* Header */}
                <div className="flex flex-col items-center gap-[12px]">
                  <img src="https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__" alt="UOI Logo" className="w-[100px] h-[50px] object-contain" />
                  <p className="text-[32px] font-bold leading-[38.4px] text-[#212121] text-center">Create Account</p>
                  <p className="text-[16px] leading-[24px] text-[#212121] text-center">Check that information you provide is accurate before proceeding.</p>
                </div>

                {/* Fields */}
                <div className="flex flex-col gap-[16px] w-full">
                  {/* NRIC/FIN */}
                  <div className="flex flex-col gap-[12px]">
                    <label className="text-[14px] leading-[21px] text-[#212121]">NRIC/FIN</label>
                    <input
                      type="text"
                      value={nric}
                      onChange={(e) => setNric(e.target.value)}
                      className="w-full h-[48px] bg-[#ffffff] border border-[#000000] rounded-[8px] px-[16px] py-[12px] text-[16px] leading-[24px] text-[#212121] outline-none focus:border-[#005eb8]"
                    />
                  </div>

                  {/* Date of Birth */}
                  <div className="flex flex-col gap-[12px]">
                    <label className="text-[14px] leading-[21px] text-[#212121]">Date of Birth</label>
                    <div className="w-full h-[48px] bg-[#ffffff] border border-[#000000] rounded-[8px] px-[16px] flex items-center justify-between">
                      <input
                        type="text"
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        placeholder="DD/MM/YYYY"
                        className="flex-1 text-[16px] leading-[24px] text-[#212121] outline-none bg-transparent"
                      />
                      <Calendar className="w-[24px] h-[24px] shrink-0" />
                    </div>
                  </div>

                  {/* Email Address */}
                  <div className="flex flex-col gap-[8px]">
                    <label className="text-[14px] leading-[21px] text-[#212121]">Email Address</label>
                    <div className={`w-full h-[48px] bg-[#ffffff] border rounded-[8px] px-[16px] flex items-center gap-[8px] ${emailError ? 'border-[#dc3545]' : 'border-[#000000]'}`}>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => { setEmail(e.target.value); setEmailError(''); }}
                        className="flex-1 text-[16px] leading-[24px] text-[#212121] outline-none bg-transparent"
                      />
                      {!otpSent && email && (
                        <button
                          onClick={handleGetOtp}
                          className="shrink-0 h-[32px] px-[16px] bg-[#ffffff] border border-[#005eb8] rounded-[8px] text-[14px] font-medium text-[#005eb8] cursor-pointer shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] hover:opacity-90"
                        >
                          Get OTP
                        </button>
                      )}
                      {otpSent && (
                        <button
                          onClick={handleGetOtp}
                          className="shrink-0 h-[32px] px-[16px] bg-[#ffffff] border border-[#005eb8] rounded-[8px] text-[14px] font-medium text-[#005eb8] cursor-pointer shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] hover:opacity-90"
                        >
                          Resend
                        </button>
                      )}
                    </div>
                    {emailError && (
                      <div className="flex items-center gap-[8px]">
                        <NoticeCircle />
                        <span className="text-[12px] leading-[16.8px] text-[#dc3545]">{emailError}</span>
                      </div>
                    )}
                  </div>

                  {/* OTP field (shown after OTP sent) */}
                  {step === 'step1-otp' && (
                    <div className="flex flex-col gap-[8px]">
                      <div className={`w-full h-[48px] bg-[#ffffff] border rounded-[8px] px-[16px] flex items-center ${otpError ? 'border-[#dc3545]' : 'border-[#000000]'}`}>
                        <input
                          type="text"
                          value={otpCode}
                          onChange={(e) => { setOtpCode(e.target.value); setOtpError(''); }}
                          placeholder="Enter code"
                          className="flex-1 text-[16px] leading-[24px] text-[#212121] outline-none bg-transparent placeholder-[#8d8d8d]"
                        />
                      </div>
                      {otpError && (
                        <div className="flex items-center gap-[8px]">
                          <NoticeCircle />
                          <span className="text-[12px] leading-[16.8px] text-[#dc3545]">{otpError}</span>
                        </div>
                      )}
                      <p className="text-[14px] leading-[21px] text-[#0d6efd]">
                        Didn't receive a code? <span className="cursor-pointer underline" onClick={handleGetOtp}>Resend</span>
                      </p>
                    </div>
                  )}
                </div>

                {/* Next button */}
                <button
                  onClick={step === 'step1-otp' ? handleNextOtp : handleNextStep1}
                  className="w-full h-[52px] bg-[#005eb8] rounded-[8px] flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity"
                >
                  <span className="text-[16px] font-medium leading-[24px] text-[#ffffff]">Next</span>
                </button>
              </div>

              {/* Footer links */}
              <div className="flex flex-col gap-[12px] w-full max-w-[420px] mt-[24px]">
                <p className="text-[14px] leading-[21px] text-[#6e6e6e] text-center">
                  Already have an account? <span className="text-[#005eb8] cursor-pointer underline" onClick={() => navigate('/login')}>Log in</span>
                </p>
                <p className="text-[14px] leading-[21px] text-[#6e6e6e] text-center">
                  If you're experiencing login issues, please contact us at <span className="text-[#005eb8] cursor-pointer">help@uoi.com.sg.</span>
                </p>
              </div>
            </>
          )}

          {/* STEP 2: Set Password */}
          {step === 'step2' && (
            <>
              <div className="w-full max-w-[420px] bg-white/70 rounded-[24px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] py-[32px] px-[24px] flex flex-col gap-[32px]">
                {/* Back */}
                <button
                  onClick={() => setStep('step1-otp')}
                  className="flex items-center gap-[4px] text-[#6e6e6e] cursor-pointer hover:opacity-80 w-fit"
                >
                  <ChevronLeft className="w-[20px] h-[20px]" />
                  <span className="text-[14px] leading-[21px]">Back</span>
                </button>

                {/* Header */}
                <div className="flex flex-col items-center gap-[12px]">
                  <img src="https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__" alt="UOI Logo" className="w-[100px] h-[50px] object-contain" />
                  <p className="text-[32px] font-bold leading-[38.4px] text-[#212121] text-center">Set Password</p>
                  <p className="text-[16px] leading-[24px] text-[#212121] text-center">Enter a password for your new account.</p>
                </div>

                {/* Password fields */}
                <div className="flex flex-col gap-[16px] w-full">
                  {/* Password */}
                  <div className="flex flex-col gap-[12px]">
                    <label className="text-[14px] leading-[21px] text-[#212121]">Password</label>
                    <div className={`w-full h-[48px] bg-[#ffffff] border rounded-[8px] px-[16px] flex items-center justify-between ${passwordError ? 'border-[#dc3545]' : 'border-[#000000]'}`}>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => { setPassword(e.target.value); setPasswordError(''); }}
                        className="flex-1 text-[16px] leading-[24px] text-[#212121] outline-none bg-transparent"
                      />
                      <button onClick={() => setShowPassword(!showPassword)} className="cursor-pointer ml-[8px]">
                        {showPassword ? <EyeOff className="w-[24px] h-[24px]" /> : <Eye className="w-[24px] h-[24px]" />}
                      </button>
                    </div>
                    {passwordError && (
                      <div className="flex items-start gap-[8px]">
                        <NoticeCircle />
                        <span className="text-[12px] leading-[16.8px] text-[#dc3545]">{passwordError}</span>
                      </div>
                    )}
                    {/* Password requirements */}
                    {!passwordError && (
                      <div className="flex flex-col gap-[8px]">
                        <p className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Your password must contain at least:</p>
                        <div className="flex items-center gap-[8px]">
                          {allReqsMet ? <SuccessCircle /> : <div className="w-[16px] h-[16px] rounded-full border border-[#6e6e6e] shrink-0" />}
                          <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">8 characters</span>
                        </div>
                        <div className="flex items-center gap-[8px]">
                          {allReqsMet ? <SuccessCircle /> : <div className="w-[16px] h-[16px] rounded-full border border-[#6e6e6e] shrink-0" />}
                          <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">1 uppercase and lowercase letter</span>
                        </div>
                        <div className="flex items-center gap-[8px]">
                          {allReqsMet ? <SuccessCircle /> : <div className="w-[16px] h-[16px] rounded-full border border-[#6e6e6e] shrink-0" />}
                          <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">1 number or symbol (e.g. !, @, #)</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Confirm Password */}
                  <div className="flex flex-col gap-[12px]">
                    <label className="text-[14px] leading-[21px] text-[#212121]">Confirm Password</label>
                    <div className={`w-full h-[48px] bg-[#ffffff] border rounded-[8px] px-[16px] flex items-center justify-between ${confirmPasswordError ? 'border-[#dc3545]' : 'border-[#000000]'}`}>
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => { setConfirmPassword(e.target.value); setConfirmPasswordError(''); }}
                        className="flex-1 text-[16px] leading-[24px] text-[#212121] outline-none bg-transparent"
                      />
                      <button onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="cursor-pointer ml-[8px]">
                        {showConfirmPassword ? <EyeOff className="w-[24px] h-[24px]" /> : <Eye className="w-[24px] h-[24px]" />}
                      </button>
                    </div>
                    {confirmPasswordError && (
                      <div className="flex items-center gap-[8px]">
                        <NoticeCircle />
                        <span className="text-[12px] leading-[16.8px] text-[#dc3545]">{confirmPasswordError}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Create Account button */}
                <button
                  onClick={handleCreateAccount}
                  className="w-full h-[52px] bg-[#005eb8] rounded-[8px] flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity"
                >
                  <span className="text-[16px] font-medium leading-[24px] text-[#ffffff]">Create Account</span>
                </button>
              </div>

              {/* Footer links */}
              <div className="flex flex-col gap-[12px] w-full max-w-[420px] mt-[24px]">
                <p className="text-[14px] leading-[21px] text-[#6e6e6e] text-center">
                  Already have an account? <span className="text-[#005eb8] cursor-pointer underline" onClick={() => navigate('/login')}>Log in</span>
                </p>
                <p className="text-[14px] leading-[21px] text-[#6e6e6e] text-center">
                  If you're experiencing login issues, please contact us at <span className="text-[#005eb8] cursor-pointer">help@uoi.com.sg.</span>
                </p>
              </div>
            </>
          )}
        </div>

        {/* Right: hero image */}
        <div className="hidden md:block md:flex-1 relative">
          <img src="https://s3-alpha-sig.figma.com/img/aab6/0921/4d0afc4bf990cf584c0c3c3e94ab342d?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=evV6xk8x8mXwhl5DIkzHg2YvXWJLdjUEE4QzPiw6skwI8IIpjBvimdVwPWI3lvrYlZLeVrGLuFRhJSyQ4GLkoIysQRqfpOJ8dmtuYTF0s9CS2fmpshgKg~eT~~cvuqARWBTTgJbpm4EKFFQe~kRYW2YGiRqEXepHLEst6q0xBDgHIiQabxEZE9VchjDafhutP34bXOqxyem451w8M82FG1pcJ~uI8MojTj-DkPpVSG9U6c-dXDkuPq2ZLzeGBzySFlIhRmWkDUzHDYlXHEUa6ro4WFSx71OMT6F2uglnWSRUKZQXRbtGsylqIereApngRcCLus72riI1Hx4ANuxYcA__" alt="Travel" className="absolute inset-0 w-full h-full object-cover" />
        </div>
      </div>

      {/* Footer */}
      <footer className="w-full h-[53px] bg-[#005eb8] flex items-center justify-between px-[24px] shrink-0">
        <span className="text-[14px] leading-[21px] text-[#ffffff]">Copyright © 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.</span>
        <span className="text-[14px] leading-[21px] text-[#ffffff] text-right">All Rights Reserved.</span>
      </footer>
    </div>
  );
}