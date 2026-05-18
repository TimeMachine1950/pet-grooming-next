import "./globals.css";

export const metadata = {
  title: "泡泡爪印宠物洗护店",
  description: "专注猫狗洗护、造型修剪和皮毛护理的宠物洗护店单页网站",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
