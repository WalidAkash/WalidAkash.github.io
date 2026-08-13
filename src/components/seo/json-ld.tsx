type JsonLdProps = {
  data: object;
};

/**
 * Renders a JSON-LD `<script>` tag from a plain schema.org object built by
 * `src/lib/structured-data.ts`.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
