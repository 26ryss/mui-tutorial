import { Button, Container, Stack, Typography } from "@mui/material";
import MyDrawer from "./components/MyDrawer";
import FormMui from "./components/MyForm";

function App() {
  return (
    <Container>
      <Typography variant="h2">MUIの基本のコンポーネント</Typography>
      <Typography variant="h3">ボタン</Typography>
      <Stack direction="row" spacing={2} mb={4}>
        <Button variant="text">Text</Button>
        <Button variant="contained">Contained</Button>
        <Button variant="outlined">Outlined</Button>
      </Stack>

      <Stack sx={{ mb: 4 }}>
        <Typography variant="h3">ドロワー</Typography>
        <MyDrawer />
      </Stack>

      <Typography variant="h3">フォーム</Typography>
      <FormMui />
    </Container>
  );
}

export default App;
