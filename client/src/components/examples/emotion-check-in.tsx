import { EmotionCheckIn } from "../emotion-check-in";

export default function EmotionCheckInExample() {
  return (
    <div className="max-w-2xl">
      <EmotionCheckIn onComplete={(emotion, intensity) => console.log({ emotion, intensity })} />
    </div>
  );
}
