import Image from "next/image";

type ProfileProps = {
  name: string;
  bio: string;
  photo: string;
};

export default function Profile({ name, bio, photo }: ProfileProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={photo}
        alt={`${name} 프로필 사진`}
        width={128}
        height={128}
        loading="eager"
        className="size-32 rounded-full border-2 border-foreground object-cover"
      />
      <h1 className="mt-10 text-xl font-bold">{name}</h1>
      <p className="mt-1 text-base">{bio}</p>
    </header>
  );
}
