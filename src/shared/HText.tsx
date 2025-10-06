type Props = {
  children: React.ReactNode;
};

export default function HText({ children }: Props) {
  return (
    <p className="font-montserrat basis-3/5 text-3xl font-bold">{children}</p>
  );
}
