import { useReplay } from "../hooks/use-replay.hook";

const ReplayBtn = ({
  requestId,
  url,
}: {
  requestId: string;
  url: string | undefined;
}) => {
  const replayMutation = useReplay();

  const handleOnClick = () => {
    console.log(url, requestId);

    if (url && requestId) {
      replayMutation.mutate(
        { url, requestId },
        {
          onSuccess: () => {
            console.log("replayed!");
          },
          onError: () => {
            console.log("didnt work");
          },
        },
      );
    }
  };

  return <button onClick={handleOnClick}>Replay</button>;
};

export default ReplayBtn;
