import type {
  PolicyBodyItem,
  PolicyContentBlock,
} from "../../data/privacyPolicy";

type PolicySectionProps = {
  id: string;
  title: string;
  content: PolicyContentBlock[];
  isFirst?: boolean;
};

function PolicyBody({ item }: { item: PolicyBodyItem }) {
  if (typeof item === "string") {
    return <p>{item}</p>;
  }

  if ("subheading" in item) {
    return <h4 className="!mt-6 !mb-2 text-sm font-semibold text-gray-800">{item.subheading}</h4>;
  }

  if ("lead" in item) {
    return (
      <p>
        <strong className="font-semibold text-gray-800">{item.lead}</strong>{" "}
        {item.text}
      </p>
    );
  }

  if ("list" in item) {
    const ListTag = item.ordered ? "ol" : "ul";
    return (
      <ListTag className="!my-3 text-gray-600">
        {item.list.map((entry, index) => (
          <li key={index} className="!my-1">
            {entry}
          </li>
        ))}
      </ListTag>
    );
  }

  if ("table" in item) {
    const [first, second] = item.table.columns;
    return (
      <div className="not-prose my-4 overflow-x-auto rounded-lg border border-gray-200">
        <table className="w-full min-w-[560px] border-collapse text-left text-[13px] leading-snug">
          <thead className="bg-gray-50 text-gray-800">
            <tr>
              <th scope="col" className="w-[38%] px-4 py-3 font-semibold">
                {first}
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                {second}
              </th>
            </tr>
          </thead>
          <tbody>
            {item.table.rows.map(([label, detail], index) => (
              <tr key={index} className="border-t border-gray-200 align-top">
                <td className="px-4 py-3 font-medium text-gray-800">{label}</td>
                <td className="px-4 py-3 text-gray-600">{detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <p className="flex flex-wrap gap-x-5 gap-y-1">
      {item.links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {link.label} ↗
        </a>
      ))}
    </p>
  );
}

export default function PolicySection({
  id,
  title,
  content,
  isFirst = false,
}: PolicySectionProps) {
  return (
    <section
      id={id}
      className={
        isFirst
          ? "scroll-mt-28"
          : "scroll-mt-28 mt-12 border-t border-gray-200 pt-12 md:mt-14 md:pt-14"
      }
    >
      <h2>{title}</h2>
      {content.map((block) => (
        <div key={block.heading}>
          <h3>{block.heading}</h3>
          {block.paragraphs.map((item, index) => (
            <PolicyBody key={index} item={item} />
          ))}
        </div>
      ))}
    </section>
  );
}
