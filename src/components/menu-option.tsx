const MenuOption = () => {
  return (
    <box
      flexDirection="column"
      backgroundColor="#0D1117"
      width="100%"
      padding={1}
      flexShrink={0}
      border
      borderColor="#30363D"
    >
      <text fg="#4ECDC4">Menu options</text>
      <text fg="#888888">Keybindings:</text>
      <text fg="#AAAAAA">Esc - To back to the main menu</text>
      <text fg="#AAAAAA">Enter - To confirm your answer </text>
      <text fg="#AAAAAA">q - To exit</text>
    </box>
  );
};
export default MenuOption;
