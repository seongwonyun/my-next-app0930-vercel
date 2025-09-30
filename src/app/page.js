export default function Home() {
  return (
    <div className="p-3">
      <h3>첫번째 버전입니다.</h3>
      <p>DATABASE_URL={process.env.DATABASE_URL}</p>
      <p>NEXTAUTH_SECRET={process.env.NEXTAUTH_SECRET}</p>
      <p>NEXTAUTH_URL={process.env.NEXTAUTH_URL}</p>
      <p>GOOGLE_CLIENT_ID={process.env.GOOGLE_CLIENT_ID}</p>
      <p>GOOGLE_CLIENT_SECRET={process.env.GOOGLE_CLIENT_SECRET}</p>
      <p>OPENAI_API_KEY={process.env.OPENAI_API_KEY}</p>
      <p>STRIPE_SECRET_KEY={process.env.STRIPE_SECRET_KEY}</p>
      <p>NEXT_PUBLIC_API_URL={process.env.NEXT_PUBLIC_API_URL}</p>
      <p>
        NEXT_PUBLIC_STRIPE_PUBLIC_KEY=
        {process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY}
      </p>

      <p></p>
    </div>
  );
}
