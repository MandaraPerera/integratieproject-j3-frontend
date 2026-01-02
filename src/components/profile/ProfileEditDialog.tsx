import {Button, createListCollection, Dialog, Field, Fieldset, Input, Portal, Select} from "@chakra-ui/react";
import {useEffect} from "react";
import {Controller, useForm} from "react-hook-form";
import {toaster} from "@/components/ui";
import {usePlayerMutations} from "@/hooks";
import type {CountryType, GenderType, Player, UpdatePlayerProfileRequest} from "@/model";
import {COUNTRY_OPTIONS, GENDER_OPTIONS} from "@/model";

interface ProfileEditDialogProps {
    open: boolean
    setOpen: (open: boolean) => void
    player: Player
}

interface FormValues {
    birthDate: string
    country?: CountryType
    gender?: GenderType
}

const countries = createListCollection({items: COUNTRY_OPTIONS})
const genders = createListCollection({items: GENDER_OPTIONS})

export function ProfileEditDialog({open, setOpen, player}: ProfileEditDialogProps) {
    const {updateProfile: {mutate: updateProfile, isPending}} = usePlayerMutations()
    const {register, handleSubmit, formState: {errors}, control, reset} = useForm<FormValues>({
        defaultValues: {
            birthDate: "",
            country: undefined,
            gender: undefined
        }
    })

    useEffect(() => {
        if (!open) return

        reset({
            birthDate: player.birthDate ?? "",
            country: player.country as CountryType,
            gender: player.gender as GenderType
        })
    }, [open, player, reset]);

    const onSubmit = handleSubmit((values: FormValues) => {
        const data: UpdatePlayerProfileRequest = {
            birthDate: values.birthDate,
            country: values.country,
            gender: values.gender,
        }
        updateProfile(data, {
            onSuccess: () => {
                setOpen(false)
                toaster.create({type: "success", title: "Profile updated successfully!"})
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
                                <Dialog.Title fontSize="xl">Edit Platform Data</Dialog.Title>
                            </Dialog.Header>
                            <Dialog.Body>
                                <Fieldset.Root w="100%">
                                    <Fieldset.Content>

                                        <Field.Root invalid={!!errors.birthDate}>
                                            <Field.Label>Birthdate</Field.Label>
                                            <Input
                                                type="date" bg="white"
                                                {...register("birthDate", {
                                                    pattern: {
                                                        value: /^\d{4}-\d{2}-\d{2}$/,
                                                        message: "Use YYYY-MM-DD"
                                                    },
                                                })}
                                            />
                                            <Field.ErrorText>{errors.birthDate?.message}</Field.ErrorText>
                                        </Field.Root>

                                        <Field.Root invalid={!!errors.gender}>
                                            <Field.Label>Gender</Field.Label>
                                            <Controller
                                                control={control}
                                                name="gender"
                                                render={({field}) => (
                                                    <Select.Root
                                                        name={field.name}
                                                        collection={genders}
                                                        value={field.value ? [field.value] : []}
                                                        onValueChange={({value}) => field.onChange(value[0] ?? undefined as GenderType | undefined)}
                                                        onInteractOutside={() => field.onBlur()}
                                                    >
                                                        <Select.HiddenSelect/>

                                                        <Select.Control>
                                                            <Select.Trigger bg="white">
                                                                <Select.ValueText placeholder="Select gender"/>
                                                            </Select.Trigger>
                                                            <Select.IndicatorGroup>
                                                                <Select.Indicator/>
                                                            </Select.IndicatorGroup>
                                                        </Select.Control>

                                                        <Select.Positioner>
                                                            <Select.Content>
                                                                {genders.items.map((gender) => (
                                                                    <Select.Item item={gender} key={gender.value}>
                                                                        {gender.label}
                                                                        <Select.ItemIndicator/>
                                                                    </Select.Item>
                                                                ))}
                                                            </Select.Content>
                                                        </Select.Positioner>
                                                    </Select.Root>
                                                )}
                                            />
                                            <Field.ErrorText>{errors.gender?.message}</Field.ErrorText>
                                        </Field.Root>

                                        <Field.Root invalid={!!errors.country}>
                                            <Field.Label>Country</Field.Label>
                                            <Controller
                                                control={control}
                                                name="country"
                                                render={({field}) => (
                                                    <Select.Root
                                                        name={field.name}
                                                        collection={countries}
                                                        value={field.value ? [field.value] : []}
                                                        onValueChange={({value}) => field.onChange(value[0] ?? undefined as CountryType | undefined)}
                                                        onInteractOutside={() => field.onBlur()}
                                                    >
                                                        <Select.HiddenSelect/>

                                                        <Select.Control>
                                                            <Select.Trigger bg="white">
                                                                <Select.ValueText placeholder="Select country"/>
                                                            </Select.Trigger>
                                                            <Select.IndicatorGroup>
                                                                <Select.Indicator/>
                                                            </Select.IndicatorGroup>
                                                        </Select.Control>

                                                        <Select.Positioner>
                                                            <Select.Content>
                                                                {countries.items.map((country) => (
                                                                    <Select.Item item={country} key={country.value}>
                                                                        {country.label}
                                                                        <Select.ItemIndicator/>
                                                                    </Select.Item>
                                                                ))}
                                                            </Select.Content>
                                                        </Select.Positioner>
                                                    </Select.Root>
                                                )}
                                            />
                                            <Field.ErrorText>{errors.country?.message}</Field.ErrorText>
                                        </Field.Root>

                                    </Fieldset.Content>
                                </Fieldset.Root>
                            </Dialog.Body>
                            <Dialog.Footer>
                                <Dialog.ActionTrigger asChild>
                                    <Button variant="surface" rounded="full" disabled={isPending}>
                                        Cancel
                                    </Button>
                                </Dialog.ActionTrigger>
                                <Button colorPalette="purple" type="submit" rounded="full"
                                        loading={isPending} loadingText="Saving..">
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