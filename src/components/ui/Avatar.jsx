function Avatar({ name, image, size = "h-9 w-9", textSize = "text-xs" }) {
  if (image) {
    return (
      <img
        src={image}
        alt=""
        className={`${size} shrink-0 rounded-full bg-surface object-cover`}
      />
    );
  }

  const initials = name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div
      className={`${size} flex shrink-0 items-center justify-center rounded-full bg-primary/15 ${textSize} font-semibold text-highlight`}
    >
      {initials}
    </div>
  );
}

export default Avatar;
