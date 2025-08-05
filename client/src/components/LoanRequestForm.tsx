import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { LTVSlider } from "./LTVSlider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  borrowerId: z.string().default("current-user-wallet"),
  collateralToken: z.string().default("BTC"),
  loanToken: z.string().default("USDT"),
  status: z.string().default("pending"),
  liquidationThreshold: z.string().default("85.00"),
  borrowAmount: z.string().min(1, "Borrow amount is required"),
  duration: z.string().min(1, "Duration is required"),
  apr: z.string().min(1, "APR is required"),
});

interface LoanDetails {
  maxBorrowable: number;
  liquidationThreshold: number;
  btcCollateralNeeded: string;
  collateralValueNeeded: string;
}

export function LoanRequestForm() {
  const { toast } = useToast();
  const [ltvRatio, setLtvRatio] = useState(75);
  const [loanDetails, setLoanDetails] = useState<LoanDetails | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      borrowerId: "current-user-wallet", // This would come from wallet connection
      collateralToken: "BTC",
      loanToken: "USDT",
      status: "pending",
      liquidationThreshold: "85.00",
      borrowAmount: "",
      duration: "",
      apr: "",
    },
  });

  const borrowAmount = form.watch("borrowAmount");

  // Calculate loan details when amount or LTV changes
  useEffect(() => {
    if (borrowAmount && parseFloat(borrowAmount) > 0) {
      calculateLoanDetails(parseFloat(borrowAmount), ltvRatio);
    }
  }, [borrowAmount, ltvRatio]);

  const calculateLoanDetails = (amount: number, ltv: number) => {
    const btcPrice = 65000; // Mock BTC price
    const ltvDecimal = ltv / 100;
    const collateralValueNeeded = amount / ltvDecimal;
    const btcCollateralNeeded = collateralValueNeeded / btcPrice;
    
    setLoanDetails({
      maxBorrowable: amount,
      liquidationThreshold: 85,
      btcCollateralNeeded: btcCollateralNeeded.toFixed(8),
      collateralValueNeeded: collateralValueNeeded.toFixed(2),
    });
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    
    // Simulate API call delay
    setTimeout(() => {
      form.reset();
      setLoanDetails(null);
      setIsSubmitting(false);
      toast({
        title: "Success",
        description: "Loan request created successfully!",
      });
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 bg-primary-orange rounded-full flex items-center justify-center">
            <span className="text-white text-lg">+</span>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-800" data-testid="text-new-loan-title">New Loan Request</h2>
            <p className="text-sm text-gray-600">Submit a new loan request to the marketplace. Your Bitcoin will serve as collateral to secure the loan.</p>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-6" data-testid="text-create-loan-title">Create Loan Request</h3>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Borrow Amount */}
              <FormField
                control={form.control}
                name="borrowAmount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Borrow Amount (USDT)</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="50,000" 
                        {...field} 
                        data-testid="input-borrow-amount"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              {/* Collateral Amount */}
              <FormItem>
                <FormLabel>Collateral Amount (wBTC)</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="Auto-calculated" 
                    value={loanDetails?.btcCollateralNeeded || "Auto-calculated"}
                    readOnly 
                    className="bg-gray-50 text-gray-600"
                    data-testid="input-collateral-amount"
                  />
                </FormControl>
              </FormItem>
            </div>
            
            {/* LTV Ratio Slider */}
            <div>
              <LTVSlider value={ltvRatio} onChange={setLtvRatio} />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Duration */}
              <FormField
                control={form.control}
                name="duration"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Duration</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-duration">
                          <SelectValue placeholder="Select duration" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="7">7 days</SelectItem>
                        <SelectItem value="14">14 days</SelectItem>
                        <SelectItem value="30">30 days</SelectItem>
                        <SelectItem value="60">60 days</SelectItem>
                        <SelectItem value="90">90 days</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              {/* APR */}
              <FormField
                control={form.control}
                name="apr"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>APR (%)</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="8.5" 
                        step="0.1"
                        type="number"
                        {...field} 
                        data-testid="input-apr"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            {/* Loan Details Summary */}
            {loanDetails && (
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-800 mb-3" data-testid="text-loan-details-title">Loan Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Max Borrowable Amount</p>
                    <p className="font-semibold text-gray-800" data-testid="text-max-borrowable">${loanDetails.maxBorrowable.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Liquidation Threshold</p>
                    <p className="font-semibold text-warning" data-testid="text-liquidation-threshold">{loanDetails.liquidationThreshold}%</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">BTC Collateral Needed</p>
                    <p className="font-semibold text-gray-800" data-testid="text-btc-collateral">{loanDetails.btcCollateralNeeded} wBTC</p>
                  </div>
                </div>
              </div>
            )}
            
            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary-orange hover:bg-primary-orange-dark text-white py-3 px-4 rounded-lg font-medium transition-colors duration-200 btn-hover"
              data-testid="button-submit-loan-request"
            >
              {isSubmitting ? "Submitting..." : "Submit Loan Request"}
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
