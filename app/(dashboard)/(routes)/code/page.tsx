"use client";

import axios from "axios";
import * as z from "zod";
import { Code } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
// Use ChatCompletionMessageParam as requested
// import { ChatCompletionMessageParam } from "openai/resources/chat/completions.mjs";
import { useState } from "react";
import ReactMarkdown from "react-markdown";

import { formSchema } from "./constants";
import { useRouter } from "next/navigation";

import { Heading } from "@/components/heading";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Empty from "@/components/empty";
import Loader from "@/components/loader";
import { BotAvatar } from "@/components/bot-avatar";
import { UserAvatar } from "@/components/user-avatar";
import { cn } from "@/lib/utils";
import { useProModal } from "@/hooks/use-pro-modal";
import toast from "react-hot-toast";

// type MessageType = string | any[] | null | undefined;

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const CodePage = () => {
  const proModal = useProModal();
  const router = useRouter();
  // const [messages, setMessages] = useState<ChatCompletionMessageParam[]>([]); // Use ChatCompletionMessageParam type for messages
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      prompt: "",
    },
  });

  const isLoading = form.formState.isSubmitting;

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      // Use ChatCompletionMessageParam for the user message
      // const userMessage: ChatCompletionMessageParam = {
      //   role: "user", // This should now work since we're using ChatCompletionMessageParam
      //   content: values.prompt,
      // };
      // const newMessages = [...messages, userMessage];

      // const response = await axios.post("/api/code", {
      //   messages: newMessages,
      // });

      // // Assuming response.data is an assistant message
      // setMessages((current) => [...current, userMessage, response.data]);


      const userMessage: ChatMessage = {
        role: "user",
        content: values.prompt,
      };
      
      const newMessages = [...messages, userMessage];
      
      // const response = await axios.post<ChatMessage>("/api/code", {
      //   messages: newMessages,
      // });

      const response = await axios.post<{
        role: "assistant";
        content: string | null;
      }>("/api/code", {
        messages: newMessages,
      });
      
      setMessages((current) => [
        ...current,
        userMessage,
        {
          role: "assistant",
          content: response.data.content ?? "",
        },
      ]);

      form.reset();
    } catch (error: unknown) {
      // catch (error: any) {

      //   if (error?.response?.status === 403) {
      //     proModal.onOpen();
      //   }else {
      //     toast.error("Something went wrong");
      //   }
      // }
      if (axios.isAxiosError(error) && error.response?.status === 403) {
        proModal.onOpen();
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      router.refresh();
    }
  };

  // const renderMessageContent = (message: MessageType) => {
  //   if (typeof message === "string") {
  //     return message;
  //   } else if (Array.isArray(message)) {
  //     return message.map((part, index) => {
  //       if (typeof part === "string") {
  //         return <span key={index}>{part}</span>;
  //       } else if ("text" in part) {
  //         return <span key={index}>{part.text}</span>;
  //       }
  //       return null;
  //     });
  //   }
  //   return null;
  // };

  // const renderMessageContent = (
  //   content: ChatCompletionMessageParam["content"],
  // ): string => {
  //   if (typeof content === "string") {
  //     return content;
  //   }

  //   if (Array.isArray(content)) {
  //     return content.map((part) => ("text" in part ? part.text : "")).join("");
  //   }

  //   return "";
  // };

  return (
    <div>
      <Heading
        title="Code Generation"
        description="Genreate code using descriptive text."
        icon={Code}
        iconColor="text-green-700"
        bgColor="bg-green-700/10"
      />
      <div className="px-4 lg:px-8">
        <div>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="
                rounded-lg border w-full p-4 px-3 md:px-6 focus-within:shadow-sm grid grid-cols-12 gap-2"
            >
              <FormField
                name="prompt"
                render={({ field }) => (
                  <FormItem className="col-span-12 lg:col-span-10">
                    <FormControl className="m-0 p-0">
                      <Input
                        className="border-0 outline-none focus-visible:ring-0 focus-visible:ring-transparent"
                        disabled={isLoading}
                        placeholder="Simple toggle button using react hooks."
                        {...field}
                      ></Input>
                    </FormControl>
                  </FormItem>
                )}
              />
              <Button
                className="col-span-12 lg:col-span-2 w-full"
                disabled={isLoading}
              >
                Generate
              </Button>
            </form>
          </Form>
        </div>
        <div className="space-y-4 mt-4">
          {isLoading && (
            <div className="p-8 rounded-lg w-full flex items-center justify-center bg-muted">
              <Loader />
            </div>
          )}
          {messages.length === 0 && !isLoading && (
            <div>
              <Empty lable="No conversation started." />
            </div>
          )}

          <div className="flex flex-col-reverse gap-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={cn(
                  "p-8 w-full flex item-start gap-x-8 rounded-lg",
                  message.role === "user"
                    ? "bg-white border border-black/10"
                    : "bg-muted",
                )}
              >
                {message.role === "user" ? <UserAvatar /> : <BotAvatar />}

                <ReactMarkdown
                  components={{
                    pre: ({ ...props }) => (
                      <div className="overflow-auto w-full my-2 bg-black/10 p-2 rounded-lg">
                        <pre {...props} />
                      </div>
                    ),
                    code: ({ ...props }) => (
                      <code className="bg-black/10 rounded-lg p-1" {...props} />
                    ),
                  }}
                  className="text-sm overflow-hidden leading-7"
                >
                {message.content}
                  {/* {(renderMessageContent(message.content) as string) || ""} */}
                </ReactMarkdown>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodePage;
