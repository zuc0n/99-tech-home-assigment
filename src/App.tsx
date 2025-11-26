import { useMemo, useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { currencies, pickLatestByCurrency } from "@/utils/currency";
import {formatNumber} from "@/utils/formatNumber.ts";

type TokenInfo = {
  code: string;
  price: number;
  date: string;
  dateISO: string;
};

function App() {
  const latestMap = useMemo(() => pickLatestByCurrency(currencies), []);
  const tokenList: TokenInfo[] = useMemo(
    () =>
      Object.entries(latestMap).map(([code, v]) => ({
        code,
        price: v.price,
        date: v.date,
        dateISO: v.dateISO,
      })),
    [latestMap]
  );

  const [sendToken, setSendToken] = useState<string>(tokenList[0]?.code ?? "USDC");
  const [recvToken, setRecvToken] = useState<string>(
    tokenList.find(t => t.code !== sendToken)?.code ?? tokenList[1]?.code ?? "ETH"
  );
  const [sendAmount, setSendAmount] = useState<string>("1");
  const [recvAmount, setRecvAmount] = useState<string>("");

  const priceOf = (code: string) => latestMap[code]?.price ?? 0;

  const recalc = (
    nextSendAmount = sendAmount,
    nextSendToken = sendToken,
    nextRecvToken = recvToken
  ) => {
    const ps = priceOf(nextSendToken);
    const pr = priceOf(nextRecvToken);
    const amt = parseFloat(nextSendAmount) || 0;
    const out = pr > 0 ? (amt * ps) / pr : 0;
    setRecvAmount(formatNumber(out));
  };

  useMemo(() => {
    recalc("1", sendToken, recvToken);
  }, []);

  const onSendTokenChange = (code: string) => {
    setSendToken(code);
    if (code === recvToken) {
      const firstOther = tokenList.find(t => t.code !== code)?.code;
      if (firstOther) setRecvToken(firstOther);
    }
    recalc(sendAmount, code, code === recvToken
      ? (tokenList.find(t => t.code !== code)?.code ?? recvToken)
      : recvToken
    );
  };

  const onRecvTokenChange = (code: string) => {
    setRecvToken(code);
    if (code === sendToken) {
      const firstOther = tokenList.find(t => t.code !== code)?.code;
      if (firstOther) setSendToken(firstOther);
    }
    recalc(sendAmount, code === sendToken
      ? (tokenList.find(t => t.code !== code)?.code ?? sendToken)
      : sendToken, code
    );
  };

  const onSendAmountChange = (val: string) => {
    const clean = val.replace(/[^0-9.-]/g, "");
    setSendAmount(clean);
    recalc(clean);
  };

  const onRecvAmountChange = (val: string) => {
    const clean = val.replace(/[^0-9.-]/g, "");
    setRecvAmount(clean);
    const ps = priceOf(sendToken);
    const pr = priceOf(recvToken);
    const amt = parseFloat(clean) || 0;
    const back = ps > 0 ? (amt * pr) / ps : 0;
    setSendAmount(formatNumber(back));
  };

  const swapSides = () => {
    const nextSend = recvToken;
    const nextRecv = sendToken;
    setSendToken(nextSend);
    setRecvToken(nextRecv);
    recalc(sendAmount, nextSend, nextRecv);
  };

  return (
    <div className="mx-auto max-w-2xl p-6">
      <div className="rounded-2xl border bg-white/70 p-5 shadow-sm backdrop-blur">
        <div className="mb-4 flex items-center justify-between">
          <h5 className="text-xl font-semibold">Swap</h5>
          <button
            type="button"
            onClick={swapSides}
            className="rounded-xl border px-3 py-2 text-sm font-medium hover:bg-gray-50"
            aria-label="Swap tokens"
            title="Swap tokens"
          >
            ⇅ Swap
          </button>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border p-4">
            <Label htmlFor="send-token" className="mb-2 block text-sm text-gray-600">
              Token to send
            </Label>
            <Select value={sendToken} onValueChange={onSendTokenChange}>
              <SelectTrigger id="send-token" className="w-full rounded-xl">
                <SelectValue placeholder="Select a token" />
              </SelectTrigger>
              <SelectContent className="max-h-64">
                {tokenList.map((t) => (
                  <SelectItem key={t.code} value={t.code}>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-medium">{t.code}</span>
                      <span className="text-xs text-gray-500">≈ ${formatNumber(t.price)}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="mt-3 grid">
              <Label htmlFor="send-amount" className="mb-1 text-sm text-gray-600">
                Amount to send
              </Label>
              <Input
                id="send-amount"
                inputMode="decimal"
                placeholder="0.00"
                value={sendAmount}
                onChange={(e) => onSendAmountChange(e.target.value)}
                className="rounded-xl"
              />
              <p className="mt-1 text-xs text-gray-500">
                Price: 1 {sendToken} ≈ ${formatNumber(priceOf(sendToken))}
              </p>
            </div>
          </div>

          {/* RECEIVE */}
          <div className="rounded-xl border p-4">
            <Label htmlFor="recv-token" className="mb-2 block text-sm text-gray-600">
              Token to receive
            </Label>
            <Select value={recvToken} onValueChange={onRecvTokenChange}>
              <SelectTrigger id="recv-token" className="w-full rounded-xl">
                <SelectValue placeholder="Select a token" />
              </SelectTrigger>
              <SelectContent className="max-h-64">
                {tokenList.map((t) => (
                  <SelectItem key={t.code} value={t.code}>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-medium">{t.code}</span>
                      <span className="text-xs text-gray-500">≈ ${formatNumber(t.price)}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="mt-3 grid">
              <Label htmlFor="receive-amount" className="mb-1 text-sm text-gray-600">
                Amount to receive
              </Label>
              <Input
                id="receive-amount"
                inputMode="decimal"
                placeholder="0.00"
                value={recvAmount}
                onChange={(e) => onRecvAmountChange(e.target.value)}
                className="rounded-xl"
              />
              <p className="mt-1 text-xs text-gray-500">
                Price: 1 {recvToken} ≈ ${formatNumber(priceOf(recvToken))}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-xl bg-gray-50 p-3 text-sm text-gray-700">
          <div className="flex items-center justify-between">
            <span>Rate</span>
            <span className="font-medium">
              1 {sendToken} ≈ {formatNumber(priceOf(sendToken) / Math.max(priceOf(recvToken), 1e-12))} {recvToken}
            </span>
          </div>
          <div className="mt-1 text-xs text-gray-500">
            Quotes as of: {latestMap[sendToken]?.date} / {latestMap[recvToken]?.date}
          </div>
        </div>
      </div>
    </div>
  );
}



export default App;
