// "use client";
// import axios from "axios";
// import * as z from "zod";
// import { Heading } from "@/components/heading";
// import { MessageSquare } from "lucide-react";
// import { useForm } from "react-hook-form";

// import { formSchema } from "./constants";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { useRouter } from "next/navigation";
// import { useState } from "react";
// import {
//   ChatCompletion,
//   ChatCompletionMessageParam,
// } from "openai/resources/index.mjs";

// const ConversationPage = () => {
//   const router = useRouter();
//   const [messages, setMessages] = useState<ChatCompletionMessageParam[]>([]);

//   const form = useForm<z.infer<typeof formSchema>>({
//     resolver: zodResolver(formSchema),
//     defaultValues: {
//       prompt: "",
//     },
//   });

//   const isLoading = form.formState.isSubmitting;

//   const onSubmit = async (values: z.infer<typeof formSchema>) => {
//     try {
//       const userMessages: ChatCompletionMessageParam = {
//         role: "user",
//         content: values.prompt,
//       };
//       const newMessages = [...messages, userMessages];

//       const response = await axios.post("/api/conversation", {
//         messages: newMessages,
//       });

//       setMessages((current) => [...current, userMessages, response.data]);
//       form.reset();
//     } catch (error: any) {
//       //TODO: Open Pro Modal
//       console.log(error);
//     } finally {
//       router.refresh();
//     }
//   };

//   return (
//     <div>
//       <Heading
//         title="Conversation"
//         description="Our most advanced conversation model."
//         icon={MessageSquare}
//         iconColor="text-violet-500"
//         bgColor="bg-violet-500/10"
//       />
//       <div className="px-4 lg:px-8">
//         <div>
//           <Form {...form}>
//             <form
//               onSubmit={form.handleSubmit(onSubmit)}
//               className="
//                 rounded-lg border w-fu; p-4 px-3 md:px-6 focus-within:shadow-sm grid grid-cols-12 gap-2"
//             >
//               <FormField
//                 name="prompt"
//                 render={({ field }) => (
//                   <FormItem className="col-span-12 lg:col-span-10">
//                     <FormControl className="m-0 p-0">
//                       <Input
//                         className="border-0 outline-none focus-visible:ring-0 focus-visible:ring-transparent"
//                         disabled={isLoading}
//                         placeholder="How do i caculate radius of a circle?"
//                         {...field}
//                       ></Input>
//                     </FormControl>
//                   </FormItem>
//                 )}
//               />
//               <Button
//                 className="col-span-12 lg:col-span-2 w-full"
//                 disabled={isLoading}
//               >
//                 Generate
//               </Button>
//             </form>
//           </Form>
//         </div>
//         <div className="space-y-4 m-4">
//           <div className="flex flex-col-reverse gap-y-4">
//             {messages.map((message, index) => (
//               <div key={index}>
//                 {!message.content}
//               </div>
//             ))}
//           </div>
//           </div>
//       </div>
//     </div>
//   );
// };

// export default ConversationPage;

"use client";
import axios from "axios";
import * as z from "zod";
import { Heading } from "@/components/heading";
import { MessageSquare } from "lucide-react";
import { useForm } from "react-hook-form";

import { formSchema } from "./constants";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useState } from "react";
// Use ChatCompletionMessageParam as requested
// import { ChatCompletionMessageParam } from "openai/resources/chat/completions.mjs";
import Empty from "@/components/empty";
import Loader from "@/components/loader";
import { cn } from "@/lib/utils";
import { UserAvatar } from "@/components/user-avatar";
import { BotAvatar } from "@/components/bot-avatar";
import { useProModal } from "@/hooks/use-pro-modal";
import toast from "react-hot-toast";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const ConversationPage = () => {
  const proModal = useProModal();
  const router = useRouter();
  // const [messages, setMessages] = useState<ChatCompletionMessageParam[]>([]);  // Use ChatCompletionMessageParam type for messages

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
      //   role: "user",  // This should now work since we're using ChatCompletionMessageParam
      //   content: values.prompt,
      // };

      const userMessage: ChatMessage = {
        role: "user",
        content: values.prompt,
      };
      const newMessages = [...messages, userMessage];

      // const response = await axios.post("/api/conversation", {
      //   messages: newMessages,
      // });

      // // Assuming response.data is an assistant message
      // setMessages((current) => [...current, userMessage, response.data]);

      const response = await axios.post<{
        role: "assistant";
        content: string | null;
      }>("/api/conversation", {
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
      //   } else {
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

  return (
    <div>
      <Heading
        title="Conversation"
        description="Our most advanced conversation model."
        icon={MessageSquare}
        iconColor="text-violet-500"
        bgColor="bg-violet-500/10"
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
                        placeholder="How do I calculate the radius of a circle?"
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
                <p className="text-bold">
                  {/* {renderMessageContent(message.content)} */}
                  {message.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConversationPage;
