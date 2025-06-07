import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
  TextField,
} from "@mui/material";
import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod/v4";

const input = z
  .object({
    name: z
      .string("名前は必須です")
      .min(1, "名前は必須です")
      .max(10, "10文字以内で入力してください"),
    gender: z.enum(["male", "female"]),
    password: z.string().min(1, "パスワードは必須です"),
    confirm: z.string().min(1, "パスワードは必須です"),
  })
  .refine((data) => data.password === data.confirm, {
    message: "パスワードが一致しません",
    path: ["confirm"],
  });

type Input = z.infer<typeof input>;

const FormMui = () => {
  const defaultValues: Input = {
    name: "",
    gender: "male",
    password: "",
    confirm: "",
  };

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<Input>({ defaultValues, resolver: zodResolver(input) });

  const genderValue = watch("gender");

  const onSubmit: SubmitHandler<Input> = (data) => console.log(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div>
        <TextField
          label="名前"
          margin="normal"
          {...register("name")}
          error={"name" in errors}
          helperText={errors.name?.message}
        />
      </div>
      <div>
        <FormControl>
          <FormLabel id="gender">性別</FormLabel>
          <RadioGroup name="gender" value={genderValue}>
            <FormControlLabel
              value="male"
              control={<Radio />}
              label="男性"
              {...register("gender")}
            />
            <FormControlLabel
              value="female"
              control={<Radio />}
              label="女性"
              {...register("gender")}
            />
          </RadioGroup>
        </FormControl>
      </div>
      <div>
        <TextField
          label="パスワード"
          margin="normal"
          type="password"
          {...register("password")}
          error={"password" in errors}
          helperText={errors.password?.message}
        />
      </div>
      <div>
        <TextField
          label="パスワード (確認)"
          margin="normal"
          type="password"
          {...register("confirm")}
          error={"confirm" in errors}
          helperText={errors.confirm?.message}
        />
      </div>
      <div>
        <Button variant="contained" type="submit">
          送信
        </Button>
      </div>
    </form>
  );
};

export default FormMui;
