import Link from "next/link";
export default function NotFound() {
  return (
    <main className="view on">
      <div className="wrap page" style={{ paddingBlock: 100 }}>
        <span className="cap">ERROR 404</span>
        <h2>
          Cold <span className="hot">iron.</span>
        </h2>
        <p className="lead">Nothing was forged at this address.</p>
        <Link className="btn" href="/">
          Back to the forge
        </Link>
      </div>
    </main>
  );
}
