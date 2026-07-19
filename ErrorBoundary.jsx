import React from "react";

// یک مرز خطای استاندارد در سطح کل برنامه، طبق «قانون خطاها»: هیچ خطای خام
// نباید به کاربر نمایش داده شود.
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("خطای رندر:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-screen flex flex-col items-center justify-center text-center px-8 bg-bg text-white gap-3">
          <p className="font-bold">مشکلی در برنامه پیش آمد</p>
          <p className="text-muted text-sm">لطفاً صفحه را دوباره بارگذاری کنید.</p>
          <button onClick={() => window.location.reload()} className="px-5 py-2.5 rounded-xl bg-gold text-[#0A0E1A] font-bold mt-2">
            بارگذاری مجدد
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
