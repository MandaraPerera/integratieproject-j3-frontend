import {Button, Field, Group, Heading, Input, Text, VStack} from "@chakra-ui/react";
import {useForm} from "react-hook-form";
import {toaster} from "@/components/ui";
import {useFriendshipMutations} from "@/hooks";

interface FormValues {
    username: string
}

export function AddFriend() {
    const {addFriendship: {mutate: addFriend, isPending}} = useFriendshipMutations()

    const {
        register,
        handleSubmit,
        formState: {errors}
    } = useForm<FormValues>()

    const onSubmit = handleSubmit((values: FormValues) => {
        addFriend({username: values.username}, {
            onSuccess: () => {
                toaster.create({
                    type: "success",
                    title: `Friend request sent to ${values.username}`
                })
            }
        })
    })

    return (
        <VStack w="100%">
            <Heading alignSelf="start">Add Friend</Heading>
            <Text alignSelf="start">You can add players with their usernames.</Text>
            <form onSubmit={onSubmit} style={{width: "100%"}}>
                <Field.Root invalid={!!errors.username}>
                    <Field.Label hidden>Username</Field.Label>
                    <Group attached w="100%">
                        <Input flex="1" placeholder="Player Username" bg="white"
                               {...register("username", {
                                   required: "Username is required",
                                   pattern: {
                                       value: /^[A-Za-z0-9]{3,255}$/,
                                       message: "Enter a valid username"
                                   }
                               })}
                        />
                        <Button type="submit" bg="bg.subtle" variant="outline" loading={isPending}>
                            Send Friend Request
                        </Button>
                    </Group>
                    <Field.ErrorText>{errors.username?.message}</Field.ErrorText>
                </Field.Root>
            </form>
        </VStack>
    )
}