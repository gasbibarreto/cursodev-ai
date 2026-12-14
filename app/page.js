import ConfettiBurst from "./confetti-burst";

export const dynamic = "force-dynamic";

const TABNEWS_CONTENTS_API_URL =
  "https://www.tabnews.com.br/api/v1/contents?per_page=1&strategy=new";
const TABNEWS_OFFICIAL_URL = "https://www.tabnews.com.br";

async function getTotalPublishedContents() {
  try {
    const response = await fetch(TABNEWS_CONTENTS_API_URL, {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      return null;
    }

    const totalHeader = response.headers.get("x-pagination-total-rows");
    const total = Number.parseInt(totalHeader ?? "", 10);

    if (!Number.isFinite(total) || total < 0) {
      return null;
    }

    return total;
  } catch {
    return null;
  }
}

export default async function HomePage() {
  const totalContents = await getTotalPublishedContents();
  const formattedTotal =
    totalContents !== null
      ? new Intl.NumberFormat("pt-BR").format(totalContents)
      : null;

  return (
    <div className="page-shell">
      <ConfettiBurst />

      <main className="main-container">
        <section className="card construction-card" aria-labelledby="page-title">
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>TabNews</span>
          </div>

          <h1 id="page-title" className="hero-title">
            Em construção
          </h1>

          <p className="hero-quote">
            Estamos neste exato momento reconstruindo o TabNews, um lugar na
            internet para quem trabalho com tecnologia e precisa consumir
            conteúdos com valor concreto.
          </p>

          <div className="metric-box" aria-live="polite">
            <span className="metric-label">
              Total de conteúdos publicados no TabNews
            </span>
            {formattedTotal !== null ? (
              <strong className="metric-value">{formattedTotal}</strong>
            ) : (
              <strong className="metric-value metric-fallback">
                Indisponível no momento
              </strong>
            )}
            <span className="metric-note">
              Atualizado a cada acesso pela API pública do TabNews
            </span>
          </div>

          <div className="actions-row">
            <a
              className="btn btn-primary"
              href={TABNEWS_OFFICIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Acessar o TabNews oficial</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
