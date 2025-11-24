import {Box, Button, Field, Fieldset, Heading, Input, Text, VStack} from "@chakra-ui/react";
import {useState} from "react";
import {useForm} from "react-hook-form";
import {useNavigate} from "react-router-dom";
import {PasswordInput} from "@/components/ui";

interface FormValues {
    email: string
    password: string
}

export function SignIn() {
    const {register, handleSubmit, formState: {errors}} = useForm<FormValues>()
    const [isLoadingAuth, setIsLoading] = useState<boolean>(false)
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    const navigate = useNavigate();

    const onSubmit = handleSubmit(async (values: FormValues) => {
        setIsLoading(true)
        console.log(values)

        try {
            navigate("/");
        } catch (err) {
            setErrorMsg((err as Error).message);
        } finally {
            setIsLoading(false);
        }
    })

    return (
        <VStack pt={8} color="headerText" gap={4}>
            <Box w="500px" p={4} bg="orange.50" shadow="md" rounded="xl">
                <Heading fontSize="3xl" textAlign="center">Log in</Heading>

                {
                    errorMsg && (
                        <Text textAlign="center" color="red.500" mt={3}>
                            {errorMsg}
                        </Text>
                    )
                }

                <form onSubmit={onSubmit} style={{width: "100%"}}>
                    <Fieldset.Root>
                        <Fieldset.Content>
                            <Field.Root invalid={!!errors.email}>
                                <Field.Label>
                                    Email
                                    <Text color="red.500">*</Text>
                                </Field.Label>
                                <Input autoComplete="email"
                                       {...register("email", {
                                           required: "Email is empty",
                                           pattern: {
                                               value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
                                               message: "Enter a valid email"
                                           }
                                       })} />
                                <Field.ErrorText>{errors.email?.message}</Field.ErrorText>
                            </Field.Root>

                            <Field.Root invalid={!!errors.password}>
                                <Field.Label>
                                    Password
                                    <Text color="red.500">*</Text>
                                </Field.Label>
                                <PasswordInput autoComplete="current-password"
                                               {...register("password", {
                                                   required: "Password is empty"
                                               })} />
                                <Field.ErrorText>{errors.password?.message}</Field.ErrorText>
                            </Field.Root>
                        </Fieldset.Content>

                        <Button mt={6} colorPalette="purple"
                                type="submit"
                                loading={isLoadingAuth}
                                loadingText="Signing in..."
                        >Sign In</Button>
                    </Fieldset.Root>
                </form>
            </Box>
        </VStack>
    )
}