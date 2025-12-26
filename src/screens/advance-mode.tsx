const AdvanceMode = ({ navigate }: { navigate: (screen: string) => void }) => {
  return (
    <box
      alignItems="center"
      justifyContent="flex-start"
      paddingTop={2}
      flexGrow={1}
    >
      <ascii-font font="block" text="Advance Mode" />
    </box>
  );
};

export default AdvanceMode;
