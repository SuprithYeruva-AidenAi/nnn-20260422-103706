import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DashboardService } from '../services/dashboardService';
import { UOITimeoutError, UOIUnavailableError } from '../api/uoi';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function ProductList() {
  const { productCode } = useParams<{ productCode: string }>();
  const navigate = useNavigate();
  const [items, setItems] = useState<Array<{ id: string; title: string; status?: string }>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const productNames: Record<string, string> = {
    TR01: 'Travel',
    HM01: 'Home',
    MO01: 'Motor',
    DH01: 'Domestic Helper',
  };

  useEffect(() => {
    if (!productCode) return;
    const ctrl = new AbortController();
    setLoading(true);
    setError(null);
    DashboardService.listByProduct(productCode, ctrl.signal)
      .then((data: any) => {
        const arr = Array.isArray(data) ? data : (data?.items ?? []);
        setItems(arr.map((it: any) => ({
          id: String(it.id ?? it.proposalId ?? it.policyId ?? Math.random()),
          title: String(it.productName ?? it.title ?? it.proposalNo ?? it.policyNo ?? 'Policy'),
          status: typeof it.status === 'string' ? it.status : undefined,
        })));
      })
      .catch((e: any) => {
        if (e?.name === 'AbortError') return;
        if (e instanceof UOITimeoutError) setError('The service timed out. Please try again.');
        else if (e instanceof UOIUnavailableError) setError('The service is temporarily unavailable. Please try again shortly.');
        else setError('Something went wrong. Please try again.');
      })
      .finally(() => setLoading(false));
    return () => ctrl.abort();
  }, [productCode]);

  return (
    <div className="min-h-screen w-full flex flex-col font-[Noto_Sans] bg-[#ffffff] bg-gradient-to-b from-[#005eb8]/[0.07] to-[#5c55eb]/[0.07]">
      <div className="flex-1 max-w-[980px] mx-auto w-full px-[32px] py-[48px] flex flex-col gap-[24px]">
        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-[4px] text-[#6e6e6e] cursor-pointer hover:opacity-80 w-fit"
        >
          <ChevronLeft className="w-[20px] h-[20px]" />
          <span className="text-[14px] leading-[21px]">Back to Dashboard</span>
        </button>

        <h1 className="text-[32px] font-bold leading-[38.4px] text-[#212121]">
          {productNames[productCode ?? ''] ?? productCode} Policies
        </h1>

        {error && (
          <div className="bg-[#f8d7da] border border-[#dc3545] rounded-[8px] p-[16px] flex items-center justify-between">
            <span className="text-[14px] text-[#dc3545]">{error}</span>
            <button
              onClick={() => {
                const ctrl = new AbortController();
                setLoading(true);
                setError(null);
                DashboardService.listByProduct(productCode ?? '', ctrl.signal)
                  .then((data: any) => {
                    const arr = Array.isArray(data) ? data : (data?.items ?? []);
                    setItems(arr.map((it: any) => ({
                      id: String(it.id ?? it.proposalId ?? it.policyId ?? Math.random()),
                      title: String(it.productName ?? it.title ?? it.proposalNo ?? it.policyNo ?? 'Policy'),
                      status: typeof it.status === 'string' ? it.status : undefined,
                    })));
                  })
                  .catch(() => setError('Something went wrong. Please try again.'))
                  .finally(() => setLoading(false));
              }}
              className="text-[14px] text-[#005eb8] underline cursor-pointer ml-[16px]"
            >
              Retry
            </button>
          </div>
        )}

        {loading ? (
          <div className="flex flex-col gap-[12px]">
            {[1,2,3].map(i => (
              <div key={i} className="h-[72px] bg-[#f5f5f5] rounded-[12px] animate-pulse" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="bg-[#ffffff] rounded-[12px] p-[32px] text-center shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]">
            <p className="text-[16px] text-[#6e6e6e]">No policies found for this product.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-[12px]">
            {items.map((item) => (
              <button
                key={item.id}
                className="bg-[#ffffff] rounded-[12px] p-[16px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] flex items-center justify-between cursor-pointer hover:opacity-90 text-left"
              >
                <div className="flex flex-col gap-[4px]">
                  <span className="text-[16px] font-medium leading-[24px] text-[#212121]">{item.title}</span>
                  {item.status && (
                    <span className="text-[14px] leading-[21px] text-[#6e6e6e]">{item.status}</span>
                  )}
                </div>
                <ChevronRight className="w-[16px] h-[16px] shrink-0" />
              </button>
            ))}
          </div>
        )}
      </div>

      <footer className="w-full h-[53px] bg-[#005eb8] flex items-center justify-between px-[24px] shrink-0">
        <span className="text-[14px] leading-[21px] text-[#ffffff]">Copyright © 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.</span>
        <span className="text-[14px] leading-[21px] text-[#ffffff] text-right">All Rights Reserved.</span>
      </footer>
    </div>
  );
}