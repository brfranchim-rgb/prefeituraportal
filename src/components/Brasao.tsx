import brasao from "@/assets/brasao-nova-aurora.png";

type Props = {
  className?: string;
  alt?: string;
};

export function Brasao({ className, alt = "Brasão da Prefeitura Municipal de Nova Aurora" }: Props) {
  return <img src={brasao} alt={alt} className={className} />;
}
