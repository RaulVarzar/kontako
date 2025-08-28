import Image from "next/image";

interface UserCardProps {
  name: string;
  subtitle: string;
  photoUrl: string;
}

export default function UserCard({ name, subtitle, photoUrl }: UserCardProps) {
  return (
    <div className="flex items-center p-4  max-w-[350px]">
      <Image
        src={photoUrl}
        alt={name}
        width={64}
        height={64}
        className="rounded-full aspect-square object-cover object-top"
      />
      <div className="ml-2">
        <div className="font-bold text-gray-800 text-xl">{name}</div>
        <div className="text-gray-600 text-lg leading-snug">{subtitle}</div>
      </div>
    </div>
  );
}
