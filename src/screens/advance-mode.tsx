const AdvanceMode = ({ navigate }: { navigate: (screen: string) => void }) => {
  return (
    <box alignItems="center" justifyContent="center" flexGrow={1}>
      <ascii-font font="block" text="Advance Mode" />
    </box>
  );
};

export default AdvanceMode;
