import brasaoAsset from "@/assets/brasao.asset.json";

type Props = {
  className?: string;
  alt?: string;
};

export function Brasao({ className, alt = "Brasão da Prefeitura Municipal de Nova Aurora" }: Props) {
  return <img src={brasaoAsset.url} alt={alt} className={className} />;
}
