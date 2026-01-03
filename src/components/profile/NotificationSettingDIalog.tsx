import {Button, Dialog, Field, Fieldset, Portal, Switch, Text, VStack} from "@chakra-ui/react";
import {useEffect} from "react";
import {Controller, useForm} from "react-hook-form";
import {toaster} from "@/components/ui";
import {useNotifications} from "@/hooks/useNotificationSettings";

interface NotificationSettingsDialogProps {
    open: boolean
    setOpen: (open: boolean) => void
}

interface FormValues {
    turnNotificationInGame: boolean
    friendRequestNotificationInGame: boolean
    friendRequestNotificationEmail: boolean
}

export function NotificationSettingsDialog({open, setOpen}: NotificationSettingsDialogProps) {
    const {data: settings, updateSettings, isUpdating} = useNotifications()

    const {handleSubmit, control, reset} = useForm<FormValues>({
        defaultValues: {
            turnNotificationInGame: false,
            friendRequestNotificationInGame: false,
            friendRequestNotificationEmail: false
        }
    })

    useEffect(() => {
        if (open && settings) {
            reset(settings)
        }
    }, [open, settings, reset]);

    const onSubmit = handleSubmit((values: FormValues) => {
        updateSettings(values, {
            onSuccess: () => {
                setOpen(false)
                toaster.create({type: "success", title: "Notification settings updated!"})
            },
            onError: () => {
                toaster.create({type: "error", title: "Failed to update settings"})
            }
        })
    })

    return (
        <Dialog.Root lazyMount open={open} onOpenChange={(e) => setOpen(e.open)}>
            <Portal>
                <Dialog.Backdrop/>
                <Dialog.Positioner>
                    <form onSubmit={onSubmit} style={{width: "100%"}}>
                        <Dialog.Content bg="bg.profileEditCard" w="400px">
                            <Dialog.Header>
                                <Dialog.Title fontSize="xl">Notification Settings</Dialog.Title>
                            </Dialog.Header>
                            <Dialog.Body>
                                <Fieldset.Root w="100%">
                                    <VStack gap={6} align="stretch">
                                        <Field.Root display="flex" justifyContent="space-between" alignItems="center">
                                            <Text fontSize="sm">Game Turn (In-game)</Text>
                                            <Controller
                                                control={control}
                                                name="turnNotificationInGame"
                                                render={({field}) => (
                                                    <Switch.Root colorPalette="purple" checked={field.value}
                                                                 onCheckedChange={(e) => field.onChange(e.checked)}>
                                                        <Switch.HiddenInput/>
                                                        <Switch.Control><Switch.Thumb/></Switch.Control>
                                                    </Switch.Root>
                                                )}
                                            />
                                        </Field.Root>

                                        <Field.Root display="flex" justifyContent="space-between" alignItems="center">
                                            <Text fontSize="sm">Friend Requests (In-game)</Text>
                                            <Controller
                                                control={control}
                                                name="friendRequestNotificationInGame"
                                                render={({field}) => (
                                                    <Switch.Root colorPalette="purple" checked={field.value}
                                                                 onCheckedChange={(e) => field.onChange(e.checked)}>
                                                        <Switch.HiddenInput/>
                                                        <Switch.Control><Switch.Thumb/></Switch.Control>
                                                    </Switch.Root>
                                                )}
                                            />
                                        </Field.Root>

                                        <Field.Root display="flex" justifyContent="space-between" alignItems="center">
                                            <Text fontSize="sm">Friend Requests (Email)</Text>
                                            <Controller
                                                control={control}
                                                name="friendRequestNotificationEmail"
                                                render={({field}) => (
                                                    <Switch.Root colorPalette="purple" checked={field.value}
                                                                 onCheckedChange={(e) => field.onChange(e.checked)}>
                                                        <Switch.HiddenInput/>
                                                        <Switch.Control><Switch.Thumb/></Switch.Control>
                                                    </Switch.Root>
                                                )}
                                            />
                                        </Field.Root>
                                    </VStack>
                                </Fieldset.Root>
                            </Dialog.Body>
                            <Dialog.Footer>
                                <Dialog.ActionTrigger asChild>
                                    <Button variant="surface" rounded="full">Cancel</Button>
                                </Dialog.ActionTrigger>
                                <Button colorPalette="purple" type="submit" rounded="full" loading={isUpdating}>
                                    Save
                                </Button>
                            </Dialog.Footer>
                        </Dialog.Content>
                    </form>
                </Dialog.Positioner>
            </Portal>
        </Dialog.Root>
    )
}