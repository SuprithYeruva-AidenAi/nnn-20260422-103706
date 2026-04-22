import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  DashboardService,
  type DashboardModel,
  type DashboardCard,
} from '../services/dashboardService';
import {
  UOITimeoutError,
  UOIUnavailableError,
  UOIUpstreamError,
} from '../api/uoi';
import {
  Home,
  Shield,
  File,
  Settings,
  PanelLeft,
  HelpCircle,
  Bell,
  User,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  Car,
} from 'lucide-react';

// Landing page (route "/") — shown when not authenticated
function LandingPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row font-[Noto_Sans]">
      {/* Left: form */}
      <div className="flex-1 flex flex-col items-center justify-center bg-[#ffffff] bg-gradient-to-b from-[#005eb8]/[0.07] to-[#5c55eb]/[0.07] p-[24px] md:p-[48px]">
        <div className="w-full max-w-[420px] bg-white/70 rounded-[24px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] p-[32px] flex flex-col items-center gap-[32px]">
          {/* Header */}
          <div className="flex flex-col items-center gap-[12px] w-full">
            <img src="https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__" alt="UOI Logo" className="w-[100px] h-[50px] object-contain" />
            <p className="text-[32px] font-bold leading-[38.4px] text-[#212121] text-center">Welcome to UOI Customer Portal</p>
            <p className="text-[16px] leading-[24px] text-[#212121] text-center">Manage all your policies in one portal.</p>
          </div>
          {/* Buttons */}
          <div className="flex flex-col items-center gap-[24px] w-full">
            <img src="https://s3-alpha-sig.figma.com/img/5066/4d16/b727ff45ca18ad961c6d3df8c1fcd1b3?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=FjqHumJtGyZGxD-rXOUogsw~Ee7zhArPCvFgWkRj7iPylXJtIpjUblIJEcXpIrx3-yZ~InFFfJXFj0J1AEfu8FUHqPgv3QHUJhGRbc~MoPLAH7I515FGP5c6H8orlkc2IDeON6kPGJqe3TJVYUcROI7GtBfB8J~5Z~8tkHnUdAvEkGlzd7-~MJDpCW7zcbZRCGHmDVLJudLB3woye9m0NF-qCKMKLH9VIdBRLKM5vR0GqLNMkdX1fXHty5PnjsXFHGW9SgcrSZ1J~Dg2AJgwYQDlSgLAk6sqoBcqGmqBI0YnL9W4YxIT5quGUQdrmvhDg0sBJxAL7CMrx4OXyh9e0g__" alt="Singpass" className="w-[200px] h-[42px] object-contain cursor-pointer" onClick={() => navigate('/dashboard')} />
            <div className="flex items-center gap-[16px] w-full">
              <div className="flex-1 h-px bg-[#e0e0e0]" />
              <span className="text-[16px] leading-[24px] text-[#212121]">or</span>
              <div className="flex-1 h-px bg-[#e0e0e0]" />
            </div>
            <button
              onClick={() => navigate('/login')}
              className="w-[200px] h-[42px] bg-[#ffffff] rounded-[8px] border border-[#005eb8] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity"
            >
              <span className="text-[16px] font-medium leading-[24px] text-[#005eb8]">Log in with NRIC/FIN</span>
            </button>
          </div>
        </div>
        {/* Footer links */}
        <div className="flex flex-col gap-[12px] w-full max-w-[420px] mt-[24px]">
          <p className="text-[14px] leading-[21px] text-[#6e6e6e] text-center">
            Don't have an account? <span className="text-[#005eb8] cursor-pointer underline" onClick={() => navigate('/create-account')}>Create an account</span>
          </p>
          <p className="text-[14px] leading-[21px] text-[#6e6e6e] text-center">
            If you're experiencing login issues, please contact us at <span className="text-[#005eb8] cursor-pointer">help@uoi.com.sg.</span>
          </p>
        </div>
      </div>
      {/* Right: hero image */}
      <div className="hidden md:block md:flex-1 relative">
        <img src="https://s3-alpha-sig.figma.com/img/aab6/0921/4d0afc4bf990cf584c0c3c3e94ab342d?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=evV6xk8x8mXwhl5DIkzHg2YvXWJLdjUEE4QzPiw6skwI8IIpjBvimdVwPWI3lvrYlZLeVrGLuFRhJSyQ4GLkoIysQRqfpOJ8dmtuYTF0s9CS2fmpshgKg~eT~~cvuqARWBTTgJbpm4EKFFQe~kRYW2YGiRqEXepHLEst6q0xBDgHIiQabxEZE9VchjDafhutP34bXOqxyem451w8M82FG1pcJ~uI8MojTj-DkPpVSG9U6c-dXDkuPq2ZLzeGBzySFlIhRmWkDUzHDYlXHEUa6ro4WFSx71OMT6F2uglnWSRUKZQXRbtGsylqIereApngRcCLus72riI1Hx4ANuxYcA__" alt="Travel" className="absolute inset-0 w-full h-full object-cover" />
      </div>
    </div>
  );
}

// Main Dashboard
export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const isLanding = location.pathname === '/';

  const [model, setModel] = useState<DashboardModel | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    if (isLanding) return;
    const ctrl = new AbortController();
    setLoading(true);
    setError(null);
    DashboardService.getSummary(ctrl.signal)
      .then((m) => setModel(m))
      .catch((e) => {
        if (e?.name === 'AbortError') return;
        if (e instanceof UOITimeoutError) setError('The service timed out. Please try again.');
        else if (e instanceof UOIUnavailableError) setError('The service is temporarily unavailable. Please try again shortly.');
        else setError('Something went wrong. Please try again.');
      })
      .finally(() => setLoading(false));
    return () => ctrl.abort();
  }, [isLanding]);

  const handleRefresh = () => {
    const ctrl = new AbortController();
    setLoading(true);
    setError(null);
    DashboardService.refreshSummary(ctrl.signal)
      .then(setModel)
      .catch(() => setError('Something went wrong. Please try again.'))
      .finally(() => setLoading(false));
  };

  if (isLanding) return <LandingPage />;

  const navItems = [
    { label: 'Dashboard', icon: Home, path: '/dashboard' },
    { label: 'Policies', icon: Shield, path: '/policies' },
    { label: 'Claims', icon: File, path: '/claims' },
    { label: 'Rewards', icon: Settings, path: '/rewards' },
  ];

  const coverageCards = [
    {
      title: 'Travel',
      icon: <ArrowRight className="w-[24px] h-[24px]" />,
      covered: true,
      productCode: 'TR01',
      policies: [
        { name: 'InsureTravel (Annual Trip)', status: 'In Force', policyNo: 'PNF320104124A23' },
        { name: 'UniTravel (Single Trip)', status: 'Expired', policyNo: 'PNF320104124A23' },
      ],
      nudge: true,
    },
    {
      title: 'Home',
      icon: <Home className="w-[24px] h-[24px]" />,
      covered: true,
      productCode: 'HM01',
      policies: [
        { name: 'UniHome', status: 'Renewal Due', policyNo: 'PNF320104124A23' },
      ],
      nudge: false,
    },
    {
      title: 'Motor',
      icon: <Car className="w-[24px] h-[24px]" />,
      covered: false,
      productCode: 'MO01',
      description: 'Protect your car from $X/year with your pre-filled details. Get quote here.',
    },
    {
      title: 'Helper',
      icon: <User className="w-[24px] h-[24px]" />,
      covered: true,
      productCode: 'DH01',
      policies: [
        { name: 'UniHelper', status: 'In Force', policyNo: 'PNF320104124A23' },
      ],
      nudge: false,
    },
    {
      title: 'Hospitalisation Protection',
      icon: <Shield className="w-[24px] h-[24px]" />,
      covered: false,
      productCode: null,
      description: 'Cover day-to-day expenses when hospitalised from $X/year. Get quote here.',
    },
    {
      title: 'Personal Accident',
      icon: <User className="w-[24px] h-[24px]" />,
      covered: false,
      productCode: null,
      description: 'Get medical coverage for accidents from $X/year with your pre-filled details. Get quote here.',
    },
  ];

  const rewards = [
    {
      img: 'https://s3-alpha-sig.figma.com/img/3ccc/e6dc/76312628f87fe4b2face85c5785f97c9?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=GhaZPejTzke73Bac0TcIa9Ka8QfE1svJkJKAmX9vBmxuxClyX5GI605d2rWLR02X70oJAWg~aalQBukfGG7TAupVf84tGtC8uA3mFFdtu~CpDDoZ5Mds6AJuHjxSvF-aAU2s7q9cTSrC7J-hZ9Lud0ik~M9Kpl7AGE1nll7LSB0tXKhuyDrgHoQ0POfuhs766Iv7Bf6dFmdIQXNB0fDua5xyOuI7jUYQu3LyrFBt8--0QBFEi9TMQpLiszMlxmo2MYx7TnEVa7aAalfEuO81Uc9UoOQDZuS3jxs1umlWslzCFI32G7Z5NDCj5UhTMnQSRhIxjPOtQ9S6PftVMJW03g__',
      logo: 'https://s3-alpha-sig.figma.com/img/86bf/5a50/b8f3a3749921a7a5868d0591a840460d?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=roDYZCuP6L95dqOCJWUcchZ3j2HP8gd~x9MbTBJCHBULbSAd3GRACaGNZVY5f2SBbAQ5~gPFsFBMqRfz~Wmpxl7Zza0ZpLgIX5D-zdEe1BVX7EPzQXCMs26Afyrz1A-k0-TDwjDGZZsfftsUINAIE~iOkoXjGMtgScU6xOOTHNW~JL6Ip4AgOGfElYKGOeHY--5sMXi6qw~KPrMS8JG~FYUqwiIZlSpEeul~A~FGVIiHHqBOi~ZO-i0OUtklAkZsjLb3iBV~NtHCeWGa6G4zy2x6cPzDyTRqHozLZSh05vQYxseV-o361MFESUfScUeQMPNGr5tIyjDkLY-BvqOaSA__',
      title: '10% off KITH by Casa Products',
      desc: 'Enter promo code UOIKITH10 at checkout on www.kith.sg to enjoy the offer.',
      btn: 'Shop Now',
    },
    {
      img: 'https://s3-alpha-sig.figma.com/img/85ca/0b3b/5576e86be97d861823edf673af1c11f8?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=a6Q-4PS8zNmSpAlOSoIJckd-Mt0qPamBFfQwVawVB17k1R2k9ZcuGq~PaW-ZT2ay39Qh8WjdKmxuuBYNPbv5lOgShBkXaAcv3ruXC9eMwKH9PX9v3fCc5~zoDXLOYJqxtDA5bhwtsvSPYkBzux3Zfy~SMuQp2xHuTup6mt6YBAU1v0fsvO~oTQz0m4ZSCJauehADpfMW1t~SGV9iRdMU9FyYMBzG6FSD0sQwyGelAAtRYF036ATKHMGRAGK-pCF1cZ51tzAsQ8QNn6bRnPHXXqc1inCVU4sS6iajgHw0dF1~ZtExq32bAJ-BvfBu3EMwZhHmbuih0NRGLGfmCXciyw__',
      logo: 'https://s3-alpha-sig.figma.com/img/0a97/bee0/ba771711c17f9b573620e9c39ee75371?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=AaIqBKwZJBxD-AYIr1D7d-Z-tU9A4QIBUyszzsTsVZizP~YcsLXaaYNg7RPa9KLFNbjlb6o1dlvRj4xnQvG8VIKpThOeQx1BpwcAA6dnnXi0Fy82kW4OkQPf4vdo8UU01vpg50tFd85zpcPGfYitrrXI7qRctA0f0cGceOhaYnBVVrLP2ALIEMUQ8otnv7v6hkXG7O~wtmP982yugkwlmjf0eSf155azufB4AmbUPrl8q1Jd6XRkHBCXFNmg03L7jtWSwFvpFl4gk2rNCoyQHU50~aWwtJmn0WqoGC-SyEjL6AMcU6FbN-OGFnwCFjfeKR76n2hGjcKMRC2-r0phng__',
      title: '10% off Cat & the Fiddle Cakes',
      desc: 'Enter promo code UOICATFIDDLE10 at checkout on www.catandthefiddle to enjoy the offer.',
      btn: 'Shop Now',
    },
    {
      img: 'https://s3-alpha-sig.figma.com/img/8287/f018/93dadb02e8922d16e90a39a645f04366?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=FvBJcOyMPYJHiTC4X9l8Vkx13O3GdrJe7wpaabFamd~EcJzIoVR3jvqG2QnO98WXacHJpRnCEAR9wgS5aRkeBPplVEFH9F6t2AS56pHoZxV498Os0MDS0UrLQaG-4rGLR7p2LOOQ4EEXMvv09A6st8XqSQMUGZSuV1J8vH27mPhK6-udbegy~TWKGmOZ7VDiVZgGVt9isDg7u5LTihrUGxbcKtABoSkFE0CaO36TjvHaRRwbgMesxCzovYOA~~utbTHg1RZiBZqTUFxDDUgxybvkMNkYLCoH9~uQGrAS~8fPPx-ljm8iDmFwEdLR-L0rzG-u-lR9g0HBGraZdeAajA__',
      logo: 'https://s3-alpha-sig.figma.com/img/3aa6/8189/82dafd597dffb5e00a3a6d89d162beec?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=TOw1O9cQBy-MGUjIPJVPwkDsmgJIL4PN5crLB9WM5I73zJiYN1UpUItZE1A6iz9GEBi-E6tJjUDsrH4nAjaRlDbhKLQ7lENfpvExbfAW6nlRTMUyJscu5BqxVgmO1bSq1xhwnJqwxKZSWwKspmbPRjudGhOnEL3qq4YTvu9CygBP~P8nUDXRTFj2a0LBGNoig~VmfFFxZzTVpkgAP0SqKBi4cI-fKJQOspOmYGSqozxVqXI66MvEFy4~dbIoCUOV68OvGqYh4yoploGPlWvii7by00kY6JHa3c~PaAWEMihmm2S9InzyDdfq7y0~-zJqdGjbe-qHdeqW-Iq6-kRMEg__',
      title: '$5 Credit Reward for HEYMAX New User Sign Up ',
      desc: 'Enter promo code UOIHEYMAX5 during registration to enjoy $5 credit.',
      btn: 'Sign Up',
    },
  ];

  const getStatusColor = (status: string) => {
    if (status === 'In Force') return 'text-[#198754] bg-[#d1e7dd]';
    if (status === 'Expired') return 'text-[#dc3545] bg-[#f8d7da]';
    if (status === 'Renewal Due') return 'text-[#fd7e14] bg-[#fff3cd]';
    return 'text-[#6e6e6e] bg-[#f5f5f5]';
  };

  return (
    <div className="h-screen w-full flex flex-col overflow-hidden font-[Noto_Sans]">
      <div className="flex-1 flex flex-row overflow-hidden">
        {/* Sidebar */}
        <aside
          className={`h-full shrink-0 flex flex-col border-r border-[#000000] bg-[#ffffff] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] transition-all duration-300 overflow-y-auto ${
            sidebarOpen ? 'w-[240px]' : 'w-[64px]'
          } hidden md:flex`}
        >
          <div className="flex flex-col gap-[24px] p-[24px_16px] flex-1">
            <div className="flex flex-col gap-[10px]">
              {sidebarOpen && (
                <img src="https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__" alt="UOI Logo" className="w-[100px] h-[51px] object-contain" />
              )}
            </div>
            <nav className="flex flex-col gap-[12px]">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    className={`flex items-center gap-[12px] py-[10px] px-[12px] rounded-[8px] cursor-pointer transition-colors ${
                      isActive
                        ? 'bg-gradient-to-r from-[#005eb8]/[0.10] to-[#5c55eb]/[0.10] text-[#005eb8]'
                        : 'text-[#212121] hover:bg-[#f5f5f5]'
                    }`}
                  >
                    <item.icon className="w-[24px] h-[24px] shrink-0" />
                    {sidebarOpen && (
                      <span className={`text-[16px] leading-[24px] ${isActive ? 'font-medium text-[#005eb8]' : ''}`}>
                        {item.label}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
          <div className="p-[24px_16px] flex justify-end">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-[4px] rounded-[8px] hover:bg-[#f0f0f0] cursor-pointer"
            >
              <PanelLeft className="w-[24px] h-[24px]" />
            </button>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <header className="w-full h-[56px] bg-[#ffffff] border-b border-[#000000] flex items-center px-[24px] shrink-0">
            <div className="flex-1 flex items-center justify-end gap-[20px]">
              <HelpCircle className="w-[24px] h-[24px] cursor-pointer" />
              <Bell className="w-[24px] h-[24px] cursor-pointer" />
              <div className="w-[1px] h-[32px] bg-black/[0.09] rounded-full" />
              <div className="flex items-center gap-[8px] cursor-pointer">
                <div className="w-[32px] h-[32px] rounded-full bg-[#b3d1ff] flex items-center justify-center">
                  <span className="text-[14px] font-medium text-[#005eb8]">CW</span>
                </div>
              </div>
            </div>
          </header>

          {/* Scrollable content */}
          <main className="flex-1 overflow-y-auto bg-[#ffffff] bg-gradient-to-b from-[#005eb8]/[0.07] to-[#5c55eb]/[0.07]">
            <div className="max-w-[980px] mx-auto px-[32px] py-[48px] pb-[100px] flex flex-col gap-[28px]">

              {/* Error banner */}
              {error && (
                <div className="w-full bg-[#f8d7da] border border-[#dc3545] rounded-[8px] p-[16px] flex items-center justify-between">
                  <span className="text-[14px] text-[#dc3545]">{error}</span>
                  <button
                    onClick={handleRefresh}
                    className="text-[14px] text-[#005eb8] underline cursor-pointer ml-[16px]"
                  >
                    Retry
                  </button>
                </div>
              )}

              {/* Greeting */}
              <div className="flex flex-col gap-[12px]">
                <h1 className="text-[32px] font-bold leading-[38.4px] text-[#212121]">
                  {loading && !model ? 'Loading…' : `${model?.greeting ?? 'Good evening'}, ${model?.userName ?? 'Chris'} 👋`}
                </h1>
                <p className="text-[16px] leading-[24px] text-[#6e6e6e]">Here's an overview of your insurance policies and recent activities</p>
              </div>

              {/* Banner */}
              <div className="w-full h-[270px] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] overflow-hidden">
                <img src="https://s3-alpha-sig.figma.com/img/b174/518e/b937b0d57f4c2d0945d9af6744ea37cb?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=IgUA6SYvFf2bjGgsXM9J5LdtV64i7P4flXUmwMMHKPU2p-1U2k5xNVoMDLJGb36~0R9fhLA3-R4J8Oa6ZcLqag1QpNk-HKKxxuU-CGLDPXJ2bCTGjAYI75AgmPGXwCbFnru0pQrP17-RGZWVmZztqjrrj0iyzMaGAQi~e3rOYgP~wEvKIk~GREpl6aAlwcSxDSPWAwZ2HudtFnl80kbsFHUXAwYD7eLzdB1NQekU82kBZTpg1MxSE~pEY11CYUeEZ84SO-hyRPP68HVlYDyWBWmAFvksSIFj7q4WsTeptzmtxQeWEv2o2YTErSwcjm4BaJC1BmcmX7hfIVbtkZtFbw__" alt="Marketing Banner" className="w-full h-full object-cover" />
              </div>

              {/* Quick Actions */}
              <div className="flex flex-col gap-[20px]">
                <h2 className="text-[20px] font-bold leading-[24px] text-[#212121]">Quick Actions</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px]">
                  <button
                    onClick={() => navigate('/claims/new')}
                    className="bg-[#ffffff] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] p-[16px] flex items-start gap-[12px] cursor-pointer hover:opacity-90 transition-opacity text-left"
                  >
                    <File className="w-[24px] h-[24px] shrink-0 mt-[2px]" />
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[16px] font-medium leading-[24px] text-[#212121]">Submit Claim</span>
                      <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Prepare documents for claims</span>
                    </div>
                  </button>
                  <button
                    onClick={() => navigate('/policies/buy')}
                    className="bg-[#ffffff] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] p-[16px] flex items-start gap-[12px] cursor-pointer hover:opacity-90 transition-opacity text-left"
                  >
                    <Shield className="w-[24px] h-[24px] shrink-0 mt-[2px]" />
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[16px] font-medium leading-[24px] text-[#212121]">Buy New Policy</span>
                      <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Explore a wide range of policies</span>
                    </div>
                  </button>
                  <button
                    onClick={() => {}}
                    className="bg-[#ffffff] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] p-[16px] flex items-start gap-[12px] cursor-pointer hover:opacity-90 transition-opacity text-left"
                  >
                    <HelpCircle className="w-[24px] h-[24px] shrink-0 mt-[2px]" />
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[16px] font-medium leading-[24px] text-[#212121]">Help &amp; Support</span>
                      <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Learn more about our FAQs</span>
                    </div>
                  </button>
                </div>
              </div>

              {/* Your Coverage */}
              <div className="flex flex-col gap-[20px]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-[8px]">
                    <span className="text-[20px] font-bold leading-[24px] text-[#212121]">Your Coverage</span>
                    <span className="text-[20px] leading-[24px] text-[#6e6e6e]">
                      ({loading && !model ? '…' : (model?.cards.reduce((a, c) => a + (c.hasCoverage ? 1 : 0), 0) ?? 5)})
                    </span>
                  </div>
                  <button
                    onClick={() => navigate('/policies')}
                    className="flex items-center gap-[4px] cursor-pointer hover:opacity-80"
                  >
                    <span className="text-[14px] text-[#0d6efd]">View All</span>
                    <ArrowRight className="w-[16px] h-[16px] text-[#0d6efd]" />
                  </button>
                </div>

                {loading && !model ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px]">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="h-[260px] bg-[#f5f5f5] rounded-[8px] animate-pulse" />
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px]">
                    {coverageCards.map((card, idx) => (
                      <div
                        key={idx}
                        className="bg-[#ffffff] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] overflow-hidden flex flex-col"
                      >
                        {/* Card header */}
                        <div className="flex items-center justify-between px-[16px] py-[16px] border-b border-[#000000]">
                          <div className="flex items-center gap-[8px]">
                            {card.icon}
                            <span className="text-[16px] font-medium leading-[24px] text-[#212121]">{card.title}</span>
                          </div>
                          {card.covered ? (
                            <div className="flex items-center gap-[4px] bg-[#005eb8] rounded-[24px] px-[8px] py-[4px]">
                              <ShieldCheck className="w-[12px] h-[12px] text-white" />
                              <span className="text-[12px] font-medium text-white">COVERED</span>
                            </div>
                          ) : (
                            <div className="flex items-center gap-[4px] bg-[#f5f5f5] rounded-[24px] px-[8px] py-[4px]">
                              <span className="text-[12px] font-medium text-[#8d8d8d]">NOT COVERED</span>
                            </div>
                          )}
                        </div>
                        {/* Card body */}
                        <div className="flex-1 p-[16px] flex flex-col gap-[12px]">
                          {card.nudge && (
                            <div className="flex items-center justify-between px-[12px] py-[8px] rounded-[8px] border border-[#e0e0e0] bg-gradient-to-b from-[#005eb8]/[0.07] to-[#5c55eb]/[0.07]">
                              <span className="text-[14px] font-medium bg-gradient-to-r from-[#005eb8] to-[#5c55eb] bg-clip-text text-transparent">
                                New trip? Get covered in 2 minutes.
                              </span>
                              <button
                                onClick={() => card.productCode && navigate(`/product/${card.productCode}`)}
                                className="bg-[#005eb8] text-white text-[14px] font-medium px-[16px] py-[8px] rounded-[8px] cursor-pointer hover:opacity-90"
                              >
                                Buy Now
                              </button>
                            </div>
                          )}
                          {card.policies?.map((policy, pi) => (
                            <button
                              key={pi}
                              onClick={() => card.productCode && navigate(`/product/${card.productCode}`)}
                              className="flex items-center justify-between bg-[#f9f9f9] rounded-[12px] p-[12px] cursor-pointer hover:opacity-90 text-left"
                            >
                              <div className="flex flex-col gap-[4px]">
                                <div className="flex items-center gap-[8px]">
                                  <span className="text-[14px] font-medium text-[#212121]">{policy.name}</span>
                                  <span className={`text-[12px] px-[6px] py-[2px] rounded-full ${getStatusColor(policy.status)}`}>
                                    {policy.status}
                                  </span>
                                </div>
                                <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Policy No: {policy.policyNo}</span>
                              </div>
                              <ChevronRight className="w-[16px] h-[16px] shrink-0" />
                            </button>
                          ))}
                          {card.description && (
                            <p className="text-[16px] leading-[24px] text-[#212121]">
                              {card.description.replace('here.', '')}Get quote{' '}
                              <span
                                className="text-[#005eb8] underline cursor-pointer"
                                onClick={() => card.productCode && navigate(`/product/${card.productCode}`)}
                              >
                                here
                              </span>.
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Rewards */}
              <div className="flex flex-col gap-[20px]">
                <div className="flex items-center justify-between">
                  <span className="text-[20px] font-bold leading-[24px] text-[#212121]">Rewards</span>
                  <button
                    onClick={() => navigate('/rewards')}
                    className="flex items-center gap-[4px] cursor-pointer hover:opacity-80"
                  >
                    <span className="text-[14px] text-[#0d6efd]">View All</span>
                    <ArrowRight className="w-[16px] h-[16px] text-[#0d6efd]" />
                  </button>
                </div>
                <div className="flex flex-row gap-[20px] overflow-x-auto scrollbar-hide">
                  {rewards.map((r, i) => (
                    <div
                      key={i}
                      className="shrink-0 w-[313px] bg-[#ffffff] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] flex flex-col overflow-hidden"
                    >
                      <div className="relative">
                        <img src={r.img} alt={r.title} className="w-[313px] h-[176px] object-cover rounded-tl-[8px] rounded-tr-[8px]" />
                        <img src={r.logo} alt="logo" className="absolute bottom-[-26px] left-[16px] w-[52px] h-[52px] rounded-full object-cover border-2 border-white" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between p-[16px] pt-[36px] gap-[24px]">
                        <div className="flex flex-col gap-[12px]">
                          <p className="text-[16px] font-medium leading-[24px] text-[#212121]">{r.title}</p>
                          <p className="text-[14px] leading-[21px] text-[#6e6e6e]">{r.desc}</p>
                        </div>
                        <button className="bg-[#005eb8] text-white text-[16px] font-medium px-[16px] py-[12px] rounded-[8px] cursor-pointer hover:opacity-90 shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]">
                          {r.btn}
                        </button>
                      </div>
                    </div>
                  ))}
                  <button className="shrink-0 flex items-center justify-center w-[40px] h-[40px] self-center">
                    <ChevronRight className="w-[40px] h-[40px]" />
                  </button>
                </div>
              </div>

            </div>
          </main>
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