type CardProps = {
  title: string;
  description: string;
  icon?: string;
};

export default function Card({ title, description, icon }: CardProps) {
  return (
    <div className="border rounded-xl p-6 hover:shadow-md transition">
      {icon && <div className="text-2xl mb-2">{icon}</div>}
      <h3 className="font-semibold text-lg mb-1">{title}</h3>
      <p className="text-gray-500 text-sm">{description}</p>
    </div>
  );
}
