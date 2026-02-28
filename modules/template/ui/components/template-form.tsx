"use client"

import * as React from "react"
import { useForm } from "@tanstack/react-form"
import { toast } from "sonner"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Field,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
    InputGroup,
    InputGroupAddon,
    InputGroupText,
    InputGroupTextarea,
} from "@/components/ui/input-group"
import { useTRPC } from "@/trpc/client"
import { useMutation } from "@tanstack/react-query"
import { Loader2 } from "lucide-react"
import { Span } from "next/dist/trace"

const formSchema = z.object({
    name: z
        .string()
        .min(5, "Bug title must be at least 5 characters.")
        .max(32, "Bug title must be at most 32 characters."),
    body: z.string(),
    variables: z
        .string().refine((val) => {
            try {
                JSON.parse(val)
                return true
            } catch {
                return false
            }
        }, { message: "Invalid JSON format" }),
    image: z.string()
})

export function TemplateForm() {
    const trpc = useTRPC()
    const { mutate: createTemplate, isPending } = useMutation(trpc.template.createTemplate.mutationOptions({
        onSuccess: (data) => {
            if (data.message) {
                toast.success(data.message)
            }
        },
        onError: (error) => {
            if (error) toast.error("someething went Wrong")
        }
    }))
    const form = useForm({
        defaultValues: {
            name: "",
            body: "Hello {{1}}, we have a special discount of {{2}}% on {{3}}.",
            variables: `{'{{1}}': 'name of the customer','{{2}}': 'discount','{{3}}': 'company name'
            }`,
            image: ""
        },
        validators: {
            onSubmit: formSchema,
        },
        onSubmit: async ({ value }) => {
            // toast("You submitted the following values:", {
            //     description: (
            //         <pre className="bg-code text-code-foreground mt-2 w-[320px] overflow-x-auto rounded-md p-4">
            //             <code>{JSON.stringify(value, null, 2)}</code>
            //         </pre>
            //     ),
            //     position: "bottom-right",
            //     classNames: {
            //         content: "flex flex-col gap-2",
            //     },
            //     style: {
            //         "--border-radius": "calc(var(--radius)  + 4px)",
            //     } as React.CSSProperties,
            // })
            createTemplate({
                ...value
            })
        },
    })

    return (
        <Card className="w-full sm:max-w-md border-0 shadow-white">
            <CardHeader>
                <CardTitle>Create your Template</CardTitle>
                <CardDescription>
                    Here you create your own template to reach more people
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form
                    id="bug-report-form"
                    onSubmit={(e) => {
                        e.preventDefault()
                        form.handleSubmit()
                    }}
                >
                    <FieldGroup>
                        <form.Field
                            name="name"
                            children={(field) => {
                                const isInvalid =
                                    field.state.meta.isTouched && !field.state.meta.isValid
                                return (
                                    <Field data-invalid={isInvalid}>
                                        <FieldLabel htmlFor={field.name}>Name</FieldLabel>
                                        <Input
                                            id={field.name}
                                            name={field.name}
                                            value={field.state.value}
                                            onBlur={field.handleBlur}
                                            onChange={(e) => field.handleChange(e.target.value)}
                                            aria-invalid={isInvalid}
                                            placeholder="Make sure template name match facebook name"
                                            autoComplete="off"
                                        />
                                        {isInvalid && (
                                            <FieldError errors={field.state.meta.errors} />
                                        )}
                                    </Field>
                                )
                            }}
                        />
                        <form.Field
                            name="body"
                            children={(field) => {
                                const isInvalid =
                                    field.state.meta.isTouched && !field.state.meta.isValid
                                return (
                                    <Field data-invalid={isInvalid}>
                                        <FieldLabel htmlFor={field.name}>Template</FieldLabel>
                                        <InputGroupTextarea
                                            id={field.name}
                                            name={field.name}
                                            value={field.state.value}
                                            onBlur={field.handleBlur}
                                            onChange={(e) => field.handleChange(e.target.value)}
                                            placeholder="I'm having an issue with the login button on mobile."
                                            disabled={true}
                                            rows={6}
                                            className="min-h-24 resize-none  bg-neutral-100 text-neutral-900"
                                            aria-invalid={isInvalid}
                                        />

                                        {isInvalid && (
                                            <FieldError errors={field.state.meta.errors} />
                                        )}
                                    </Field>
                                )
                            }}
                        />
                        <form.Field
                            name="variables"
                            children={(field) => {
                                const isInvalid =
                                    field.state.meta.isTouched && !field.state.meta.isValid
                                return (

                                    <Field data-invalid={isInvalid}>
                                        <FieldLabel htmlFor={field.name}>Variables</FieldLabel>
                                        <InputGroup>
                                            <InputGroupTextarea
                                                id={field.name}
                                                name={field.name}
                                                value={field.state.value}
                                                onBlur={field.handleBlur}
                                                onChange={(e) => field.handleChange(e.target.value)}
                                                placeholder="I'm having an issue with the login button on mobile."
                                                rows={6}
                                                className="min-h-24 resize-none"
                                                aria-invalid={isInvalid}
                                            />
                                        </InputGroup>
                                        {isInvalid && (
                                            <FieldError errors={field.state.meta.errors} />
                                        )}
                                    </Field>
                                )
                            }}
                        />

                        <form.Field
                            name="name"
                            children={(field) => {
                                const isInvalid =
                                    field.state.meta.isTouched && !field.state.meta.isValid
                                return (
                                    <Field data-invalid={isInvalid}>
                                        <FieldLabel htmlFor={field.name}>Image link</FieldLabel>
                                        <Input
                                            id={field.name}
                                            name={field.name}
                                            value={field.state.value}
                                            onBlur={field.handleBlur}
                                            onChange={(e) => field.handleChange(e.target.value)}
                                            aria-invalid={isInvalid}
                                            placeholder="Past your image link"
                                            autoComplete="off"
                                        />
                                        {isInvalid && (
                                            <FieldError errors={field.state.meta.errors} />
                                        )}
                                    </Field>
                                )
                            }}
                        />
                    </FieldGroup>
                </form>
            </CardContent>
            <CardFooter>
                <Field orientation="horizontal">
                    <Button type="button" variant="outline" className="cursor-pointer" onClick={() => form.reset()}>
                        Reset
                    </Button>
                    <Button className="cursor-pointer" type="submit" form="bug-report-form" disabled={isPending}>
                                {
                                    isPending ? <Loader2 /> : <span>Create</span>
                                }
                    </Button>
                </Field>
            </CardFooter>
        </Card>
    )
}
