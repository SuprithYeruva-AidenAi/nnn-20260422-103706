import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Home,
  Shield,
  File,
  Settings,
  PanelLeft,
  HelpCircle,
  Bell,
  User,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Plane,
  Download,
  Pencil,
  ShieldCheck,
} from 'lucide-react';

const LOGO_URL = 'https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__';

type PolicyView = 'main' | 'individual';

interface PolicyEntry {
  name: string;
  status: 'In Force' | 'Renewal Due' | 'Expired';
  policyNo: string;
  insuredPerson: string;
  coveragePeriod: string;
  premiumAmount: string;
  premiumDueDate: string;
  recurringPayment: string;
  paymentMethod: string;
  actions: Array<'submit_claim' | 'view_policy' | 'renew'>;
}

interface PolicyGroup {
  label: string;
  icon: React.ReactNode;
  policies: PolicyEntry[];
  expanded: boolean;
}

const STATUS_STYLES: Record<string, string> = {
  'In Force': 'bg-[#d8ffe2] text-[#198754]',
   'Renewal Due': 'bg-[#f8f1da] text-[#b45309]',
  'Expired': 'bg-[#f8d7da] text-[#dc3545]',
};

const MASTERCARD_ICON = (
  <span className="inline-flex items-center gap-[4px]">
    <span className="inline-block w-[20px] h-[14px] rounded-[2px] bg-[#eb001b] opacity-90" style={{marginRight:'-8px'}} />
    <span className="inline-block w-[20px] h-[14px] rounded-[2px] bg-[#f79e1b] opacity-90" />
  </span>
);

function PolicyCard({
  policy,
  onSubmitClaim,
  onViewPolicy,
  onRenew,
}: {
  policy: PolicyEntry;
  onSubmitClaim: () => void;
  onViewPolicy: () => void;
  onRenew?: () => void;
}) {
  return (
    <div className="bg-[#ffffff] rounded-[8px] border border-[#000000] p-[24px] flex flex-row gap-[24px]">
      <div className="flex-1 flex flex-col gap-[24px]">
        <div className="flex flex-col gap-[4px]">
          <div className="flex items-center gap-[8px]">
            <span className="text-[18px] font-medium leading-[27px] text-[#212121]">{policy.name}</span>
            <span className={`text-[12px] px-[8px] py-[2px] rounded-[12px] font-medium ${STATUS_STYLES[policy.status] ?? 'bg-[#f5f5f5] text-[#6e6e6e]'}`}>{policy.status}</span>
          </div>
          <span className="text-[16px] leading-[24px] text-[#212121]">Policy No: {policy.policyNo}</span>
        </div>
        <div className="flex flex-row flex-wrap gap-x-[0px] gap-y-[0px]">
          <div className="flex flex-col gap-[4px] flex-1 min-w-[140px] pr-[16px] pb-[16px]">
            <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Insured Person(s)</span>
            <span className="text-[16px] leading-[24px] text-[#212121]">{policy.insuredPerson}</span>
          </div>
          <div className="flex flex-col gap-[4px] flex-1 min-w-[140px] pr-[16px] pb-[16px]">
            <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Coverage Period</span>
            <span className="text-[16px] leading-[24px] text-[#212121]">{policy.coveragePeriod}</span>
          </div>
          <div className="flex flex-col gap-[4px] flex-1 min-w-[140px] pr-[16px] pb-[16px]">
            <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Premium Amount</span>
            <span className="text-[16px] leading-[24px] text-[#212121]">{policy.premiumAmount}</span>
          </div>
          <div className="flex flex-col gap-[4px] flex-1 min-w-[140px] pr-[16px] pb-[0px]">
            <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Premium Due Date</span>
            <span className="text-[16px] leading-[24px] text-[#212121]">{policy.premiumDueDate}</span>
          </div>
          <div className="flex flex-col gap-[4px] flex-1 min-w-[140px] pr-[16px] pb-[0px]">
            <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Recurring Payment</span>
            <span className="text-[16px] leading-[24px] text-[#212121]">{policy.recurringPayment}</span>
          </div>
          <div className="flex flex-col gap-[4px] flex-1 min-w-[140px] pr-[16px] pb-[0px]">
            <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Payment Method</span>
            <div className="flex items-center gap-[8px]">
              {MASTERCARD_ICON}
              <span className="text-[16px] leading-[24px] text-[#212121]">{policy.paymentMethod}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-center gap-[12px] min-w-[126px]">
        {policy.actions.includes('renew') && (
          <button
            onClick={onRenew}
            className="w-[126px] py-[12px] bg-[#005eb8] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] text-[16px] font-medium text-[#ffffff] cursor-pointer hover:opacity-90 transition-opacity"
          >
            Renew
          </button>
        )}
        {policy.actions.includes('submit_claim') && (
          <button
            onClick={onSubmitClaim}
            className="w-[126px] py-[12px] bg-[#005eb8] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] text-[16px] font-medium text-[#ffffff] cursor-pointer hover:opacity-90 transition-opacity"
          >
            Submit Claim
          </button>
        )}
        {policy.actions.includes('view_policy') && (
          <button
            onClick={onViewPolicy}
            className="w-[126px] py-[12px] bg-[#ffffff] rounded-[8px] border border-[#005eb8] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] text-[16px] font-medium text-[#005eb8] cursor-pointer hover:opacity-90 transition-opacity"
          >
            View Policy
          </button>
        )}
      </div>
    </div>
  );
}

function IndividualPolicyPage({ onBack }: { onBack: () => void }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Policy Details');
  const [contactNumber, setContactNumber] = useState('91234567');
  const [emailAddress, setEmailAddress] = useState('chriswong@gmail.com');
  const [mailingAddress, setMailingAddress] = useState('BLK 123A #01-01 S.123456');

  const tabs = ['Policy Details', 'Contact Information', 'Document History', 'Payment History', 'Others'];

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Top section with breadcrumb, title, tabs */}
      <div className="bg-[#ffffff] px-[32px] pt-[48px] pb-[0px]">
        <div className="max-w-[980px] mx-auto flex flex-col gap-[32px]">
          {/* Breadcrumb */}
          <div className="flex items-center gap-[4px]">
            <button onClick={() => navigate('/dashboard')} className="text-[12px] leading-[16.8px] text-[#212121] cursor-pointer hover:underline">Dashboard</button>
            <ChevronRight className="w-[10px] h-[17px] text-[#212121]" />
            <button onClick={onBack} className="text-[12px] leading-[16.8px] text-[#212121] cursor-pointer hover:underline">Policies</button>
            <ChevronRight className="w-[10px] h-[17px] text-[#212121]" />
            <span className="text-[12px] font-bold leading-[16.8px] text-[#005eb8]">InsureTravel (Annual Trip) - PNF320104124A23</span>
          </div>
          {/* Title row */}
          <div className="flex items-start justify-between gap-[24px]">
            <div className="flex flex-col gap-[12px] flex-1">
              <div className="flex items-center gap-[12px]">
                <span className="text-[32px] font-bold leading-[38.4px] text-[#212121]">InsureTravel (Annual Trip)</span>
                <span className="flex items-center gap-[4px] bg-[#d8ffe2] text-[#198754] text-[12px] font-medium px-[8px] py-[2px] rounded-[12px]">
                  <ShieldCheck className="w-[12px] h-[12px]" />
                  In Force
                </span>
              </div>
              <div className="flex items-center gap-[8px]">
                <span className="text-[16px] leading-[24px] text-[#212121]">Policy No:</span>
                <span className="text-[16px] leading-[24px] text-[#212121]">PNF320104124A23</span>
              </div>
            </div>
            <div className="flex items-center gap-[12px] shrink-0">
              <button className="flex items-center gap-[8px] px-[12px] py-[12px] bg-[#ffffff] rounded-[8px] border border-[#005eb8] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] cursor-pointer hover:opacity-90">
                <Download className="w-[24px] h-[24px] text-[#005eb8]" />
                <span className="text-[16px] font-medium leading-[24px] text-[#005eb8]">Download Policy</span>
              </button>
              <button
                onClick={() => navigate('/claims/new')}
                className="px-[12px] py-[12px] bg-[#005eb8] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] text-[16px] font-medium text-[#ffffff] cursor-pointer hover:opacity-90"
              >
                Submit Claim
              </button>
            </div>
          </div>
          {/* Tabs */}
          <div className="flex items-center border-b border-[#e0e0e0]">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-[12px] py-[12px] text-[14px] leading-[21px] cursor-pointer transition-colors whitespace-nowrap ${
                  activeTab === tab
                    ? 'font-medium text-[#005eb8] border-b-2 border-[#005eb8]'
                    : 'text-[#212121] hover:text-[#005eb8]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto bg-[#ffffff] bg-gradient-to-b from-[#005eb8]/[0.07] to-[#5c55eb]/[0.07] px-[32px] py-[32px] pb-[64px]">
        <div className="max-w-[980px] mx-auto flex flex-col gap-[28px]">

          {/* Policy Details */}
          <div className="rounded-[8px] border border-[#000000] overflow-hidden">
            <div className="bg-[#ffffff] px-[24px] py-[16px] border-b border-[#000000]">
              <span className="text-[18px] font-bold leading-[27px] text-[#212121]">Policy Details</span>
            </div>
            <div className="bg-[#ffffff] p-[24px] flex flex-col gap-[24px]">
              <div className="flex flex-row flex-wrap">
                <div className="flex flex-col gap-[4px] flex-1 min-w-[140px] pr-[16px] pb-[16px]">
                  <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Insured Person(s)</span>
                  <span className="text-[16px] leading-[24px] text-[#212121]">Chris Wong</span>
                </div>
                <div className="flex flex-col gap-[4px] flex-1 min-w-[140px] pr-[16px] pb-[16px]">
                  <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Coverage Period</span>
                  <span className="text-[16px] leading-[24px] text-[#212121]">1/1/2026 - 31/12/2026</span>
                </div>
                <div className="flex flex-col gap-[4px] flex-1 min-w-[140px] pr-[16px] pb-[16px]">
                  <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Premium Amount</span>
                  <span className="text-[16px] leading-[24px] text-[#212121]">$265.20</span>
                </div>
                <div className="flex flex-col gap-[4px] flex-1 min-w-[140px] pr-[16px] pb-[0px]">
                  <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Premium Due Date</span>
                  <span className="text-[16px] leading-[24px] text-[#212121]">NA (Non-Renewal)</span>
                </div>
                <div className="flex flex-col gap-[4px] flex-1 min-w-[140px] pr-[16px] pb-[0px]">
                  <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Recurring Payment</span>
                  <span className="text-[16px] leading-[24px] text-[#212121]">No (Non-Renewal)</span>
                </div>
                <div className="flex flex-col gap-[4px] flex-1 min-w-[140px] pr-[16px] pb-[0px]">
                  <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Payment Method</span>
                  <div className="flex items-center gap-[8px]">
                    {MASTERCARD_ICON}
                    <span className="text-[16px] leading-[24px] text-[#212121]">****9111</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-row flex-wrap">
                <div className="flex flex-col gap-[4px] flex-1 min-w-[140px] pr-[16px] pb-[16px]">
                  <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Product Name</span>
                  <span className="text-[16px] leading-[24px] text-[#212121]">InsureTravel</span>
                </div>
                <div className="flex flex-col gap-[4px] flex-1 min-w-[140px] pr-[16px] pb-[16px]">
                  <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Trip Type</span>
                  <span className="text-[16px] leading-[24px] text-[#212121]">Annual Trip</span>
                </div>
                <div className="flex flex-col gap-[4px] flex-1 min-w-[140px] pr-[16px] pb-[16px]">
                  <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Group Type</span>
                  <span className="text-[16px] leading-[24px] text-[#212121]">Individual/Group</span>
                </div>
                <div className="flex flex-col gap-[4px] flex-1 min-w-[140px] pr-[16px] pb-[0px]">
                  <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Plan Type</span>
                  <span className="text-[16px] leading-[24px] text-[#212121]">Value</span>
                </div>
                <div className="flex flex-col gap-[4px] flex-1 min-w-[140px] pr-[16px] pb-[0px]">
                  <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Destination Area</span>
                  <span className="text-[16px] leading-[24px] text-[#212121]">Area 2</span>
                </div>
                <div className="flex flex-col gap-[4px] flex-1 min-w-[140px] pr-[16px] pb-[0px]">
                  <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Number of Insured</span>
                  <span className="text-[16px] leading-[24px] text-[#212121]">1 Adult</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="rounded-[8px] border border-[#000000] overflow-hidden">
            <div className="bg-[#ffffff] px-[24px] py-[16px] border-b border-[#000000] flex flex-col gap-[12px]">
              <span className="text-[18px] font-bold leading-[27px] text-[#212121]">Contact Information</span>
              <span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e]">All policy documents will be sent to the contact information tied to this specific policy.</span>
            </div>
            <div className="bg-[#ffffff] p-[24px] flex flex-col gap-[24px]">
              <div className="flex flex-row gap-[24px]">
                <div className="flex flex-col gap-[12px] flex-1">
                  <span className="text-[14px] leading-[21px] text-[#212121]">Contact Number</span>
                  <div className="flex items-center px-[16px] py-[12px] bg-[#ffffff] rounded-[8px] border border-[#000000]">
                    <input
                      type="text"
                      value={contactNumber}
                      onChange={(e) => setContactNumber(e.target.value)}
                      className="flex-1 text-[16px] leading-[24px] text-[#212121] outline-none bg-transparent"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-[12px] flex-1">
                  <span className="text-[14px] leading-[21px] text-[#212121]">Email Address</span>
                  <div className="flex items-center px-[16px] py-[12px] bg-[#ffffff] rounded-[8px] border border-[#000000]">
                    <input
                      type="email"
                      value={emailAddress}
                      onChange={(e) => setEmailAddress(e.target.value)}
                      className="flex-1 text-[16px] leading-[24px] text-[#212121] outline-none bg-transparent"
                    />
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-[12px]">
                <span className="text-[14px] leading-[21px] text-[#212121]">Mailing Address</span>
                <div className="flex items-center px-[16px] py-[12px] bg-[#ffffff] rounded-[8px] border border-[#000000]">
                  <input
                    type="text"
                    value={mailingAddress}
                    onChange={(e) => setMailingAddress(e.target.value)}
                    className="flex-1 text-[16px] leading-[24px] text-[#212121] outline-none bg-transparent"
                  />
                </div>
              </div>
            </div>
            <div className="bg-[#f9f9f9] px-[24px] py-[16px] border-t border-[#000000] flex items-center justify-between">
              <span className="text-[12px] font-medium leading-[16.8px] text-[#8d8d8d]">Changes apply to this policy immediately.</span>
              <button className="px-[16px] py-[8px] bg-[#f5f5f5] rounded-[8px] border border-[#000000] text-[14px] font-medium text-[#9e9e9e] cursor-pointer hover:opacity-90">
                Save Changes
              </button>
            </div>
          </div>

          {/* Document History */}
          <div className="rounded-[8px] border border-[#000000] overflow-hidden">
            <div className="bg-[#ffffff] px-[24px] py-[16px] border-b border-[#000000]">
              <span className="text-[18px] font-bold leading-[27px] text-[#212121]">Document History</span>
            </div>
            <div className="bg-[#ffffff] p-[24px]">
              <div className="flex flex-col">
                <div className="flex flex-row gap-[24px] px-[24px] py-[12px] bg-[#f9f9f9] rounded-tl-[8px] rounded-tr-[8px] border-t border-r border-l border-[#000000]">
                  <div className="flex-1 flex items-center justify-center">
                    <span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e]">Doc Name</span>
                  </div>
                  <div className="flex-1 flex items-center">
                    <span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e]">Doc Date</span>
                  </div>
                  <div className="w-[120px] flex items-center justify-center">
                    <span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e]">Actions</span>
                  </div>
                </div>
                {[{ name: 'Renewal Notice 1', date: '20 Jan 2026' }, { name: 'Renewal Notice 2', date: '20 Jan 2026' }].map((doc, i, arr) => (
                  <div
                    key={i}
                    className={`flex flex-row gap-[24px] px-[24px] py-[12px] bg-[#ffffff] border-t border-r border-l border-[#000000] ${
                      i === arr.length - 1 ? 'rounded-bl-[8px] rounded-br-[8px] border-b' : ''
                    }`}
                  >
                    <div className="flex-1 flex items-center justify-center">
                      <span className="text-[14px] leading-[21px] text-[#212121]">{doc.name}</span>
                    </div>
                    <div className="flex-1 flex items-center">
                      <span className="text-[14px] leading-[21px] text-[#212121]">{doc.date}</span>
                    </div>
                    <div className="w-[120px] flex items-center gap-[10px]">
                      <button className="cursor-pointer hover:opacity-70"><Pencil className="w-[20px] h-[20px] text-[#212121]" /></button>
                      <button className="cursor-pointer hover:opacity-70"><Download className="w-[20px] h-[20px] text-[#212121]" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Payment History */}
          <div className="rounded-[8px] border border-[#000000] overflow-hidden">
            <div className="bg-[#ffffff] px-[24px] py-[16px] border-b border-[#000000]">
              <span className="text-[18px] font-bold leading-[27px] text-[#212121]">Payment History</span>
            </div>
            <div className="bg-[#ffffff] p-[24px]">
              <div className="flex flex-col">
                <div className="flex flex-row gap-[24px] px-[24px] py-[12px] bg-[#f9f9f9] rounded-tl-[8px] rounded-tr-[8px] border-t border-r border-l border-[#000000]">
                  <div className="w-[180px] flex items-center justify-center"><span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e]">Transaction Date</span></div>
                  <div className="w-[160px] flex items-center justify-center"><span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e]">Transaction Type</span></div>
                  <div className="w-[170px] flex items-center"><span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e]">Payment Method</span></div>
                  <div className="flex-1 flex items-center justify-center"><span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e]">Amount</span></div>
                  <div className="flex-1 flex items-center justify-center"><span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e]">Status</span></div>
                </div>
                {[
                  { txDate: 'PNF320104124A23', txType: 'AXS Bill Collection', amount: '$265.20', status: 'Successful', statusStyle: 'bg-[#d8ffe2] text-[#198754]' },
                  { txDate: 'PNF320104124A23', txType: 'AXS Bill Collection', amount: '$265.20', status: 'Unsuccessful', statusStyle: 'bg-[#f8d7da] text-[#dc3545]' },
                ].map((tx, i, arr) => (
                  <div
                    key={i}
                    className={`flex flex-row gap-[24px] px-[24px] py-[12px] bg-[#ffffff] border-t border-r border-l border-[#000000] ${
                      i === arr.length - 1 ? 'rounded-bl-[8px] rounded-br-[8px] border-b' : ''
                    }`}
                  >
                    <div className="w-[180px] flex items-center justify-center"><span className="text-[14px] leading-[21px] text-[#212121]">{tx.txDate}</span></div>
                    <div className="w-[160px] flex items-center justify-center"><span className="text-[14px] font-medium leading-[21px] text-[#212121]">{tx.txType}</span></div>
                    <div className="w-[170px] flex items-center gap-[4px]">
                      {MASTERCARD_ICON}
                      <span className="text-[14px] leading-[21px] text-[#212121]">****9111</span>
                    </div>
                    <div className="flex-1 flex items-center justify-center"><span className="text-[14px] leading-[21px] text-[#212121]">{tx.amount}</span></div>
                    <div className="flex-1 flex items-center">
                      <span className={`text-[12px] font-medium px-[8px] py-[2px] rounded-[12px] ${tx.statusStyle}`}>{tx.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Others */}
          <div className="rounded-[8px] border border-[#000000] overflow-hidden">
            <div className="bg-[#ffffff] px-[24px] py-[16px] border-b border-[#000000] flex flex-col gap-[12px]">
              <span className="text-[18px] font-bold leading-[27px] text-[#212121]">Others</span>
              <span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e]">If this policy is purchased via an agent, please contact agent-in-charge for any updates or changes to policy.</span>
            </div>
            <div className="bg-[#ffffff] p-[24px]">
              <div className="flex flex-row flex-wrap">
                <div className="flex flex-col gap-[4px] flex-1 min-w-[140px] pr-[16px]">
                  <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Agent-in-Charge (Agent ID)</span>
                  <span className="text-[16px] leading-[24px] text-[#212121]">Albert Tan (102434123)</span>
                </div>
                <div className="flex flex-col gap-[4px] flex-1 min-w-[140px] pr-[16px]">
                  <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Mobile Number</span>
                  <span className="text-[16px] leading-[24px] text-[#212121]">9812 32345</span>
                </div>
                <div className="flex flex-col gap-[4px] flex-1 min-w-[140px]">
                  <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Email Address</span>
                  <span className="text-[16px] leading-[24px] text-[#212121]">albertan@aia.com</span>
                </div>
              </div>
            </div>
          </div>

          <p className="text-[16px] leading-[24px] text-[#212121]">
            For any amendments to your policy, please contact{' '}
            <span className="text-[#005eb8] underline cursor-pointer">help@uoi.com.sg</span>.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Policies() {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [policyFilter, setPolicyFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [view, setView] = useState<PolicyView>('main');

  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    Travel: true,
    Home: true,
    Helper: true,
    Motor: false,
    'Hospitalisation Protection': false,
    'Personal Accident': false,
  });

  const toggleGroup = (label: string) => {
    setExpandedGroups((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const navItems = [
    { label: 'Dashboard', icon: Home, path: '/dashboard' },
    { label: 'Policies', icon: Shield, path: '/policies' },
    { label: 'Claims', icon: File, path: '/claims' },
    { label: 'Rewards', icon: Settings, path: '/rewards' },
  ];

  const travelPolicies: PolicyEntry[] = [
    {
      name: 'InsureTravel (Annual Trip)',
      status: 'In Force',
      policyNo: 'PNF320104124A23',
      insuredPerson: 'Chris Wong',
      coveragePeriod: '1/1/2026 - 31/12/2026',
      premiumAmount: '$265.20',
      premiumDueDate: 'NA (Non-Renewal)',
      recurringPayment: 'No (Non-Renewal)',
      paymentMethod: '****9111',
      actions: ['submit_claim', 'view_policy'],
    },
    {
      name: 'UniTravel (Single Trip)',
      status: 'In Force',
      policyNo: 'PNF320104124A23',
      insuredPerson: 'Chris Wong (Policyholder), Jane Wong, Joseph Wong, Jennifer Wong',
      coveragePeriod: '12/12/2026 - 15/12/2026',
      premiumAmount: '$265.20',
      premiumDueDate: 'NA (Non-Renewal)',
      recurringPayment: 'No (Non-Renewal)',
      paymentMethod: '****9111',
      actions: ['submit_claim', 'view_policy'],
    },
    {
      name: 'UniTravel (Single Trip)',
      status: 'In Force',
      policyNo: 'PNF320104124A23',
      insuredPerson: 'Chris Wong',
      coveragePeriod: '12/11/2026 - 15/11/2026',
      premiumAmount: '$35.20',
      premiumDueDate: 'NA (Non-Renewal)',
      recurringPayment: 'No (Non-Renewal)',
      paymentMethod: '****9111',
      actions: ['submit_claim', 'view_policy'],
    },
  ];

  const homePolicies: PolicyEntry[] = [
    {
      name: 'UniHome',
      status: 'Renewal Due',
      policyNo: 'PNF320104124A23',
      insuredPerson: 'Chris Wong',
      coveragePeriod: '1/1/2026 - 31/12/2026',
      premiumAmount: '$525.00',
      premiumDueDate: '31/12/2026',
      recurringPayment: 'Yes',
      paymentMethod: '****9111',
      actions: ['renew', 'submit_claim', 'view_policy'],
    },
  ];

  const helperPolicies: PolicyEntry[] = [
    {
      name: 'UniHelper',
      status: 'In Force',
      policyNo: 'PNF320104124A23',
      insuredPerson: 'Chris Wong',
      coveragePeriod: '1/1/2026 - 31/12/2026',
      premiumAmount: '$525.00',
      premiumDueDate: '31/12/2026',
      recurringPayment: 'Yes',
      paymentMethod: '****9111',
      actions: ['submit_claim', 'view_policy'],
    },
  ];

  const policyGroups: Array<{ label: string; icon: React.ReactNode; policies: PolicyEntry[]; count: number }> = [
    { label: 'Travel', icon: <Plane className="w-[24px] h-[24px]" />, policies: travelPolicies, count: travelPolicies.length },
    { label: 'Home', icon: <Home className="w-[24px] h-[24px]" />, policies: homePolicies, count: homePolicies.length },
    { label: 'Helper', icon: <User className="w-[24px] h-[24px]" />, policies: helperPolicies, count: helperPolicies.length },
    { label: 'Motor', icon: <span className="w-[24px] h-[24px] flex items-center justify-center text-[#212121]">🚗</span>, policies: [], count: 0 },
    { label: 'Hospitalisation Protection', icon: <span className="w-[24px] h-[24px] flex items-center justify-center text-[#212121]">🏥</span>, policies: [], count: 0 },
    { label: 'Personal Accident', icon: <User className="w-[24px] h-[24px]" />, policies: [], count: 0 },
  ];

  const filteredGroups = policyGroups.map((g) => {
    let policies = g.policies;
    if (policyFilter !== 'All') {
      const filterMap: Record<string, string[]> = {
        'Travel, Home': ['Travel', 'Home'],
      };
      const allowed = filterMap[policyFilter];
      if (allowed && !allowed.includes(g.label)) return { ...g, policies: [], count: 0 };
    }
    if (statusFilter !== 'All') {
      policies = policies.filter((p) => p.status === statusFilter);
    }
    return { ...g, policies, count: policies.length };
  });

  const policyFilterOptions = ['All', 'Travel', 'Home', 'Helper', 'Motor', 'Travel, Home'];
  const statusFilterOptions = ['All', 'In Force', 'Renewal Due', 'Expired'];

  if (view === 'individual') {
    return (
      <div className="h-screen w-full flex flex-col overflow-hidden font-[Noto_Sans]">
        <div className="flex-1 flex flex-row overflow-hidden">
          {/* Sidebar */}
          <aside className={`h-full shrink-0 flex-col border-r border-[#000000] bg-[#ffffff] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] transition-all duration-300 overflow-y-auto hidden md:flex ${
            sidebarOpen ? 'w-[240px]' : 'w-[64px]'
          }`}>
            <div className="flex flex-col gap-[24px] p-[24px_16px] flex-1">
              <div className="flex flex-col gap-[10px]">
                {sidebarOpen && <img src={LOGO_URL} alt="UOI Logo" className="w-[100px] h-[51px] object-contain" />}
              </div>
              <nav className="flex flex-col gap-[12px]">
                {navItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <button key={item.path} onClick={() => navigate(item.path)}
                      className={`flex items-center gap-[12px] py-[10px] px-[12px] rounded-[8px] cursor-pointer transition-colors ${
                        isActive ? 'bg-gradient-to-r from-[#005eb8]/[0.10] to-[#5c55eb]/[0.10] text-[#005eb8]' : 'text-[#212121] hover:bg-[#f5f5f5]'
                      }`}>
                      <item.icon className="w-[24px] h-[24px] shrink-0" />
                      {sidebarOpen && <span className={`text-[16px] leading-[24px] ${isActive ? 'font-medium text-[#005eb8]' : ''}`}>{item.label}</span>}
                    </button>
                  );
                })}
              </nav>
            </div>
            <div className="p-[24px_16px] flex justify-end">
              <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-[4px] rounded-[8px] hover:bg-[#f0f0f0] cursor-pointer">
                <PanelLeft className="w-[24px] h-[24px]" />
              </button>
            </div>
          </aside>
          {/* Main */}
          <div className="flex-1 flex flex-col overflow-hidden">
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
            <IndividualPolicyPage onBack={() => setView('main')} />
          </div>
        </div>
        <footer className="w-full h-[53px] bg-[#005eb8] flex items-center justify-between px-[24px] shrink-0">
          <span className="text-[14px] leading-[21px] text-[#ffffff]">Copyright © 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.</span>
          <span className="text-[14px] leading-[21px] text-[#ffffff] text-right">All Rights Reserved.</span>
        </footer>
      </div>
    );
  }

  return (
    <div className="h-screen w-full flex flex-col overflow-hidden font-[Noto_Sans]">
      <div className="flex-1 flex flex-row overflow-hidden">
        {/* Sidebar */}
        <aside className={`h-full shrink-0 flex-col border-r border-[#000000] bg-[#ffffff] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] transition-all duration-300 overflow-y-auto hidden md:flex ${
          sidebarOpen ? 'w-[240px]' : 'w-[64px]'
        }`}>
          <div className="flex flex-col gap-[24px] p-[24px_16px] flex-1">
            <div className="flex flex-col gap-[10px]">
              {sidebarOpen && <img src={LOGO_URL} alt="UOI Logo" className="w-[100px] h-[51px] object-contain" />}
            </div>
            <nav className="flex flex-col gap-[12px]">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <button key={item.path} onClick={() => navigate(item.path)}
                    className={`flex items-center gap-[12px] py-[10px] px-[12px] rounded-[8px] cursor-pointer transition-colors ${
                      isActive ? 'bg-gradient-to-r from-[#005eb8]/[0.10] to-[#5c55eb]/[0.10] text-[#005eb8]' : 'text-[#212121] hover:bg-[#f5f5f5]'
                    }`}>
                    <item.icon className="w-[24px] h-[24px] shrink-0" />
                    {sidebarOpen && <span className={`text-[16px] leading-[24px] ${isActive ? 'font-medium text-[#005eb8]' : ''}`}>{item.label}</span>}
                  </button>
                );
              })}
            </nav>
          </div>
          <div className="p-[24px_16px] flex justify-end">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-[4px] rounded-[8px] hover:bg-[#f0f0f0] cursor-pointer">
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

              {/* Breadcrumb */}
              <div className="flex items-center gap-[4px]">
                <button onClick={() => navigate('/dashboard')} className="text-[12px] leading-[16.8px] text-[#212121] cursor-pointer hover:underline">Dashboard</button>
                <ChevronRight className="w-[10px] h-[17px] text-[#212121]" />
                <span className="text-[12px] font-bold leading-[16.8px] text-[#005eb8]">Policies</span>
              </div>

              {/* Title + Buy Policy */}
              <div className="flex flex-col gap-[24px]">
                <div className="flex items-center gap-[12px]">
                  <div className="flex-1">
                    <h1 className="text-[32px] font-bold leading-[38.4px] text-[#212121]">Policies</h1>
                  </div>
                  <button
                    onClick={() => navigate('/policies/buy')}
                    className="px-[16px] py-[12px] bg-[#005eb8] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] text-[16px] font-medium text-[#ffffff] cursor-pointer hover:opacity-90 transition-opacity"
                  >
                    Buy Policy
                  </button>
                </div>

                {/* Filters */}
                <div className="flex flex-row gap-[12px]">
                  <div className="relative w-[230px]">
                    <div className="flex items-center justify-between px-[16px] py-[12px] bg-[#ffffff] rounded-[8px] border border-[#000000] cursor-pointer">
                      <div className="flex items-center gap-[8px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Policy:</span>
                        <span className="text-[14px] leading-[21px] text-[#212121]">{policyFilter}</span>
                      </div>
                      <ChevronDown className="w-[16px] h-[16px]" />
                    </div>
                    <select
                      value={policyFilter}
                      onChange={(e) => setPolicyFilter(e.target.value)}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full"
                    >
                      {policyFilterOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                    </select>
                  </div>
                  <div className="relative w-[230px]">
                    <div className="flex items-center justify-between px-[16px] py-[12px] bg-[#ffffff] rounded-[8px] border border-[#000000] cursor-pointer">
                      <div className="flex items-center gap-[8px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Status:</span>
                        <span className="text-[14px] leading-[21px] text-[#212121]">{statusFilter}</span>
                      </div>
                      <ChevronDown className="w-[16px] h-[16px]" />
                    </div>
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full"
                    >
                      {statusFilterOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              {/* Policy Groups */}
              <div className="flex flex-col gap-[24px]">
                {filteredGroups.map((group) => {
                  const isExpanded = expandedGroups[group.label] ?? false;
                  return (
                    <div key={group.label} className="bg-[#ffffff] rounded-[8px] border-b border-[#000000] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] overflow-hidden">
                      <button
                        onClick={() => toggleGroup(group.label)}
                        className="w-full flex items-center gap-[8px] px-[24px] py-[16px] cursor-pointer hover:bg-[#f9f9f9] transition-colors"
                      >
                        <div className="flex items-center gap-[8px] flex-1">
                          {group.icon}
                          <span className="text-[18px] font-medium leading-[27px] text-[#212121]">
                            {group.label} ({group.count})
                          </span>
                        </div>
                        {isExpanded ? <ChevronUp className="w-[24px] h-[24px]" /> : <ChevronDown className="w-[24px] h-[24px]" />}
                      </button>

                      {isExpanded && (
                        <div className="px-[24px] pb-[24px] flex flex-col gap-[24px]">
                          {group.policies.length === 0 ? (
                            <p className="text-[14px] leading-[21px] text-[#212121]">
                              You don't have any {group.label} policies with UOI. Explore plans{' '}
                              <span
                                className="text-[#005eb8] underline cursor-pointer"
                                onClick={() => navigate('/policies/buy')}
                              >
                                here
                              </span>.
                            </p>
                          ) : (
                            group.policies.map((policy, pi) => (
                              <PolicyCard
                                key={pi}
                                policy={policy}
                                onSubmitClaim={() => navigate('/claims/new')}
                                onViewPolicy={() => setView('individual')}
                                onRenew={() => navigate('/policies/buy')}
                              />
                            ))
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Footer note */}
              <p className="text-[14px] leading-[21px] text-[#212121]">
                Unable to find a policy? Please contact us at{' '}
                <span className="text-[#005eb8] underline cursor-pointer">help@uoi.com.sg</span>.
              </p>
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